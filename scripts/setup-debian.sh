#!/bin/bash

# Script de Setup para Ambiente Debian de Produção
# AntiGolpe - Setup de Produção

set -e

echo "🚀 Configurando ambiente Debian para AntiGolpe..."

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Verificar se está rodando como root
if [[ $EUID -eq 0 ]]; then
   print_error "Este script não deve ser executado como root"
   exit 1
fi

# Atualizar sistema
print_info "Atualizando sistema..."
sudo apt update && sudo apt upgrade -y

# Instalar dependências essenciais
print_info "Instalando dependências essenciais..."
sudo apt install -y \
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
    docker.io \
    docker-compose \
    python3-pip \
    python3-venv \
    nodejs \
    npm

# Configurar Docker
print_info "Configurando Docker..."
sudo usermod -aG docker $USER
sudo systemctl enable docker
sudo systemctl start docker

# Configurar firewall
print_info "Configurando firewall..."
sudo ufw --force enable
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow ssh
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 81/tcp  # Nginx Proxy Manager

# Configurar fail2ban
print_info "Configurando fail2ban..."
sudo systemctl enable fail2ban
sudo systemctl start fail2ban

# Criar diretórios necessários
print_info "Criando diretórios do projeto..."
mkdir -p ~/antigolpe
mkdir -p ~/antigolpe/data/npm/data
mkdir -p ~/antigolpe/data/npm/letsencrypt
mkdir -p ~/antigolpe/staticfiles

# Configurar rede Docker
print_info "Configurando rede Docker..."
docker network create nginx-net 2>/dev/null || true

# Configurar variáveis de ambiente
print_info "Configurando variáveis de ambiente..."
cat > ~/antigolpe/.env << EOF
# AntiGolpe - Variáveis de Ambiente de Produção
DJANGO_SETTINGS_MODULE=whatsapp_bot.settings
SECRET_KEY=$(openssl rand -hex 32)
DEBUG=False
ALLOWED_HOSTS=localhost,127.0.0.1,your-domain.com

# Database
DATABASE_URL=sqlite:///db.sqlite3

# Email
EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password

# Stripe
STRIPE_PUBLIC_KEY=your-stripe-public-key
STRIPE_SECRET_KEY=your-stripe-secret-key

# OpenAI
OPENAI_API_KEY=your-openai-api-key

# Twilio
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token

# Firebase
FIREBASE_CREDENTIALS_PATH=/path/to/firebase-credentials.json

# Sentry
SENTRY_DSN=your-sentry-dsn
EOF

print_warning "⚠️  IMPORTANTE: Configure as variáveis no arquivo ~/antigolpe/.env"

# Configurar Nginx
print_info "Configurando Nginx..."
sudo tee /etc/nginx/sites-available/antigolpe << EOF
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;
    
    location / {
        proxy_pass http://localhost:81;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF

sudo ln -sf /etc/nginx/sites-available/antigolpe /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# Configurar SSL com Let's Encrypt
print_info "Configurando SSL..."
print_warning "⚠️  Execute o comando abaixo após configurar o domínio:"
echo "sudo certbot --nginx -d your-domain.com -d www.your-domain.com"

# Configurar backup automático
print_info "Configurando backup automático..."
sudo tee /etc/cron.daily/antigolpe-backup << EOF
#!/bin/bash
# Backup diário do AntiGolpe
BACKUP_DIR="/var/backups/antigolpe"
DATE=\$(date +%Y%m%d_%H%M%S)

mkdir -p \$BACKUP_DIR

# Backup do banco de dados
docker exec django-api python manage.py dumpdata > \$BACKUP_DIR/db_\$DATE.json

# Backup dos arquivos estáticos
tar -czf \$BACKUP_DIR/staticfiles_\$DATE.tar.gz -C ~/antigolpe/staticfiles .

# Manter apenas os últimos 7 backups
find \$BACKUP_DIR -name "*.json" -mtime +7 -delete
find \$BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete
EOF

sudo chmod +x /etc/cron.daily/antigolpe-backup

# Configurar monitoramento básico
print_info "Configurando monitoramento..."
sudo tee /etc/systemd/system/antigolpe-monitor.service << EOF
[Unit]
Description=AntiGolpe Health Check
After=network.target

[Service]
Type=oneshot
ExecStart=/usr/bin/curl -f http://localhost:81 || exit 1
User=root

[Install]
WantedBy=multi-user.target
EOF

sudo systemctl enable antigolpe-monitor
sudo systemctl start antigolpe-monitor

# Configurar logrotate
print_info "Configurando rotação de logs..."
sudo tee /etc/logrotate.d/antigolpe << EOF
/home/*/antigolpe/logs/*.log {
    daily
    missingok
    rotate 30
    compress
    delaycompress
    notifempty
    create 644 root root
}
EOF

print_success "🎉 Setup do ambiente Debian concluído!"

echo ""
print_info "📋 Próximos passos:"
echo "1. Configure as variáveis no arquivo ~/antigolpe/.env"
echo "2. Clone o repositório: git clone <repo-url> ~/antigolpe"
echo "3. Configure o domínio no Nginx"
echo "4. Execute: sudo certbot --nginx -d your-domain.com"
echo "5. Inicie os containers: cd ~/antigolpe && docker-compose up -d"
echo ""
print_info "🔧 Comandos úteis:"
echo "- Ver logs: docker-compose logs -f"
echo "- Reiniciar: docker-compose restart"
echo "- Backup manual: sudo /etc/cron.daily/antigolpe-backup"
echo "- Status: docker-compose ps"
echo ""
print_warning "⚠️  Reinicie o sistema para aplicar todas as configurações" 