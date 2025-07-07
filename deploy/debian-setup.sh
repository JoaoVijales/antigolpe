#!/bin/bash

# Script de configuração para ambiente de produção Debian - AntiGolpe
# Uso: sudo ./debian-setup.sh

set -e

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Função para imprimir mensagens
print_message() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Verificar se está rodando como root
if [ "$EUID" -ne 0 ]; then
    print_error "Este script deve ser executado como root (sudo)"
    exit 1
fi

print_message "🚀 Configurando ambiente de produção Debian para AntiGolpe..."

# =============================================================================
# ATUALIZAÇÃO DO SISTEMA
# =============================================================================
print_message "Atualizando sistema..."
apt-get update
apt-get upgrade -y

# =============================================================================
# INSTALAÇÃO DE DEPENDÊNCIAS BÁSICAS
# =============================================================================
print_message "Instalando dependências básicas..."
apt-get install -y \
    curl \
    wget \
    git \
    vim \
    htop \
    ufw \
    fail2ban \
    nginx \
    certbot \
    python3-certbot-nginx \
    postgresql \
    postgresql-contrib \
    redis-server \
    docker.io \
    docker-compose \
    nodejs \
    npm \
    python3 \
    python3-pip \
    python3-venv \
    python3-dev \
    build-essential \
    libpq-dev \
    libssl-dev \
    libffi-dev \
    supervisor \
    logrotate \
    cron \
    unzip \
    zip

# =============================================================================
# CONFIGURAÇÃO DO DOCKER
# =============================================================================
print_message "Configurando Docker..."
systemctl enable docker
systemctl start docker
usermod -aG docker $SUDO_USER

# =============================================================================
# CONFIGURAÇÃO DO POSTGRESQL
# =============================================================================
print_message "Configurando PostgreSQL..."
systemctl enable postgresql
systemctl start postgresql

# Criar usuário e banco para a aplicação
sudo -u postgres psql << EOF
CREATE USER antigolpe WITH PASSWORD 'antigolpe_prod_password';
CREATE DATABASE antigolpe_prod OWNER antigolpe;
GRANT ALL PRIVILEGES ON DATABASE antigolpe_prod TO antigolpe;
\q
EOF

# =============================================================================
# CONFIGURAÇÃO DO REDIS
# =============================================================================
print_message "Configurando Redis..."
systemctl enable redis-server
systemctl start redis-server

# =============================================================================
# CONFIGURAÇÃO DO NGINX
# =============================================================================
print_message "Configurando Nginx..."

# Criar configuração do Nginx
cat > /etc/nginx/sites-available/antigolpe << 'EOF'
server {
    listen 80;
    server_name antigolpe.com www.antigolpe.com;
    
    # Redirecionar para HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name antigolpe.com www.antigolpe.com;
    
    # SSL será configurado pelo Certbot
    
    # Frontend (Next.js)
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
    
    # Backend API (Django)
    location /api/ {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
    
    # Webhooks
    location /webhooks/ {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    
    # Arquivos estáticos
    location /static/ {
        alias /var/www/antigolpe/static/;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Arquivos de mídia
    location /media/ {
        alias /var/www/antigolpe/media/;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Segurança
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;
    
    # Gzip
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied expired no-cache no-store private must-revalidate auth;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss;
}
EOF

# Ativar o site
ln -sf /etc/nginx/sites-available/antigolpe /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# Testar configuração
nginx -t

# =============================================================================
# CONFIGURAÇÃO DO SUPERVISOR
# =============================================================================
print_message "Configurando Supervisor..."

# Configuração para o backend Django
cat > /etc/supervisor/conf.d/antigolpe-backend.conf << 'EOF'
[program:antigolpe-backend]
command=/var/www/antigolpe/venv/bin/gunicorn --workers 4 --bind 127.0.0.1:8000 whatsapp_bot.wsgi:application
directory=/var/www/antigolpe/django
user=www-data
autostart=true
autorestart=true
redirect_stderr=true
stdout_logfile=/var/log/antigolpe/backend.log
environment=DJANGO_SETTINGS_MODULE="whatsapp_bot.settings",PYTHONPATH="/var/www/antigolpe/django"
EOF

# Configuração para o frontend Next.js
cat > /etc/supervisor/conf.d/antigolpe-frontend.conf << 'EOF'
[program:antigolpe-frontend]
command=/usr/bin/npm start
directory=/var/www/antigolpe/next
user=www-data
autostart=true
autorestart=true
redirect_stderr=true
stdout_logfile=/var/log/antigolpe/frontend.log
environment=NODE_ENV="production",PORT="3000"
EOF

# Criar diretório de logs
mkdir -p /var/log/antigolpe
chown www-data:www-data /var/log/antigolpe

# =============================================================================
# CONFIGURAÇÃO DE SEGURANÇA
# =============================================================================
print_message "Configurando segurança..."

# Configurar firewall
ufw --force enable
ufw default deny incoming
ufw default allow outgoing
ufw allow ssh
ufw allow 80/tcp
ufw allow 443/tcp
ufw allow 22/tcp

# Configurar Fail2ban
cat > /etc/fail2ban/jail.local << 'EOF'
[DEFAULT]
bantime = 3600
findtime = 600
maxretry = 3

[sshd]
enabled = true
port = ssh
filter = sshd
logpath = /var/log/auth.log
maxretry = 3

[nginx-http-auth]
enabled = true
filter = nginx-http-auth
port = http,https
logpath = /var/log/nginx/error.log
maxretry = 3
EOF

systemctl enable fail2ban
systemctl restart fail2ban

# =============================================================================
# CONFIGURAÇÃO DE BACKUP
# =============================================================================
print_message "Configurando backup..."

# Criar script de backup
cat > /usr/local/bin/antigolpe-backup.sh << 'EOF'
#!/bin/bash

BACKUP_DIR="/var/backups/antigolpe"
DATE=$(date +%Y%m%d_%H%M%S)

mkdir -p $BACKUP_DIR

# Backup do banco de dados
sudo -u postgres pg_dump antigolpe_prod > $BACKUP_DIR/db_backup_$DATE.sql

# Backup dos arquivos de mídia
tar -czf $BACKUP_DIR/media_backup_$DATE.tar.gz -C /var/www/antigolpe/media .

# Backup das configurações
tar -czf $BACKUP_DIR/config_backup_$DATE.tar.gz \
    /etc/nginx/sites-available/antigolpe \
    /etc/supervisor/conf.d/antigolpe-*.conf \
    /var/www/antigolpe/django/whatsapp_bot/settings.py

# Manter apenas os últimos 7 backups
find $BACKUP_DIR -name "*.sql" -mtime +7 -delete
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete

echo "Backup concluído: $DATE"
EOF

chmod +x /usr/local/bin/antigolpe-backup.sh

# Adicionar ao crontab para backup diário
(crontab -l 2>/dev/null; echo "0 2 * * * /usr/local/bin/antigolpe-backup.sh") | crontab -

# =============================================================================
# CONFIGURAÇÃO DE MONITORAMENTO
# =============================================================================
print_message "Configurando monitoramento..."

# Script de health check
cat > /usr/local/bin/antigolpe-health.sh << 'EOF'
#!/bin/bash

# Verificar se os serviços estão rodando
services=("nginx" "postgresql" "redis-server" "supervisor")

for service in "${services[@]}"; do
    if ! systemctl is-active --quiet $service; then
        echo "ERRO: Serviço $service não está rodando"
        systemctl restart $service
    fi
done

# Verificar se as aplicações estão respondendo
if ! curl -f http://localhost:3000 > /dev/null 2>&1; then
    echo "ERRO: Frontend não está respondendo"
    supervisorctl restart antigolpe-frontend
fi

if ! curl -f http://localhost:8000/api/health/ > /dev/null 2>&1; then
    echo "ERRO: Backend não está respondendo"
    supervisorctl restart antigolpe-backend
fi

echo "Health check concluído: $(date)"
EOF

chmod +x /usr/local/bin/antigolpe-health.sh

# Adicionar ao crontab para health check a cada 5 minutos
(crontab -l 2>/dev/null; echo "*/5 * * * * /usr/local/bin/antigolpe-health.sh") | crontab -

# =============================================================================
# CONFIGURAÇÃO DE LOGS
# =============================================================================
print_message "Configurando rotação de logs..."

cat > /etc/logrotate.d/antigolpe << 'EOF'
/var/log/antigolpe/*.log {
    daily
    missingok
    rotate 30
    compress
    delaycompress
    notifempty
    create 644 www-data www-data
    postrotate
        supervisorctl restart antigolpe-backend
        supervisorctl restart antigolpe-frontend
    endscript
}
EOF

# =============================================================================
# FINALIZAÇÃO
# =============================================================================
print_message "Reiniciando serviços..."
systemctl restart nginx
systemctl restart supervisor
systemctl restart postgresql
systemctl restart redis-server

print_success "✅ Configuração do ambiente de produção concluída!"
print_message ""
print_message "📋 Próximos passos:"
print_message "1. Configure o SSL com Certbot: certbot --nginx -d antigolpe.com"
print_message "2. Configure as variáveis de ambiente em /var/www/antigolpe/.env"
print_message "3. Execute o deploy da aplicação"
print_message "4. Configure monitoramento externo (UptimeRobot, etc.)"
print_message ""
print_message "📁 Diretórios importantes:"
print_message "- Aplicação: /var/www/antigolpe/"
print_message "- Logs: /var/log/antigolpe/"
print_message "- Backups: /var/backups/antigolpe/"
print_message "- Configurações: /etc/nginx/sites-available/antigolpe"
print_message ""
print_success "🚀 Ambiente pronto para produção!" 