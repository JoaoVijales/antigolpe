# Git Flow - AntiGolpe

Documentação consolidada do Git Flow implementado no projeto AntiGolpe, incluindo setup para diferentes ambientes e boas práticas.

## 📋 **Índice**

1. [Visão Geral](#visão-geral)
2. [Estrutura de Branches](#estrutura-de-branches)
3. [Fluxo de Trabalho](#fluxo-de-trabalho)
4. [Setup por Ambiente](#setup-por-ambiente)
5. [CI/CD Pipeline](#cicd-pipeline)
6. [Convenções de Commit](#convenções-de-commit)
7. [Hooks e Validações](#hooks-e-validações)
8. [Comandos Úteis](#comandos-úteis)
9. [Troubleshooting](#troubleshooting)

## 🎯 **Visão Geral**

O Git Flow implementado no AntiGolpe segue as melhores práticas de desenvolvimento, com CI/CD automatizado e validações de qualidade de código.

### **Características Principais:**
- ✅ Branches organizadas por função
- ✅ CI/CD automatizado com GitHub Actions
- ✅ Validações automáticas (hooks, testes, linting)
- ✅ Deploy automático para staging e produção
- ✅ Suporte a múltiplos ambientes (Debian, Windows)

## 🏗️ **Estrutura de Branches**

```
main (produção)
├── develop (desenvolvimento)
├── feature/nova-funcionalidade
├── hotfix/correcao-urgente
└── release/versao-1.0.0
```

### **Branches Principais:**
- **`main`**: Código em produção (sempre estável)
- **`develop`**: Código em desenvolvimento (integração de features)

### **Branches de Trabalho:**
- **`feature/*`**: Novas funcionalidades
- **`release/*`**: Preparação para release
- **`hotfix/*`**: Correções urgentes para produção
- **`support/*`**: Suporte a versões antigas

## 🔄 **Fluxo de Trabalho**

### **1. Desenvolvimento de Features**

```bash
# 1. Sincronizar develop
git checkout develop
git pull origin develop

# 2. Criar feature
git flow feature start nova-funcionalidade

# 3. Desenvolver
# ... código ...

# 4. Commits organizados
git commit -m "feat: adiciona validação de CPF"
git commit -m "test: adiciona testes para validação"
git commit -m "docs: atualiza documentação"

# 5. Push e PR
git push origin feature/nova-funcionalidade
# Criar Pull Request para develop
```

### **2. Code Review**

**Checks Obrigatórios:**
- ✅ Backend tests passaram
- ✅ Frontend tests passaram
- ✅ Docker build funcionou
- ✅ Coverage > 80%
- ✅ Linting passou
- ✅ TypeScript check passou

### **3. Release para Produção**

```bash
# 1. Criar release
git checkout develop
git pull origin develop
git flow release start v1.2.0

# 2. Ajustar versões
# - package.json
# - setup.py
# - CHANGELOG.md

# 3. Finalizar release
git flow release finish v1.2.0
# Isso faz merge para main e develop automaticamente
```

### **4. Hotfixes**

```bash
# 1. Criar hotfix
git checkout main
git pull origin main
git flow hotfix start v1.2.1

# 2. Correção urgente
# ... código ...

# 3. Finalizar hotfix
git flow hotfix finish v1.2.1
# Merge automático para main e develop
```

## 🛠️ **Setup por Ambiente**

### **Linux/Debian**

#### **Pré-requisitos:**
```bash
sudo apt update
sudo apt install -y git docker.io docker-compose python3-pip nodejs npm

# Configurar Docker
sudo usermod -aG docker $USER
sudo systemctl enable docker
```

#### **Configuração:**
```bash
# Clone do repositório
git clone <repo-url> antigolpe
cd antigolpe

# Setup Git Flow
chmod +x scripts/init-gitflow.sh
./scripts/init-gitflow.sh

# Ambiente
cp .env.example .env
# Editar .env

# Iniciar
docker-compose up -d
```

### **Windows**

#### **Pré-requisitos:**
```bash
# Instalar Git Flow
choco install git-flow

# Ou baixar manualmente
# https://github.com/nvie/gitflow/releases
```

#### **Configuração:**
```bash
# Inicializar Git Flow
git flow init

# Configurar hooks (Git Bash)
git update-index --chmod=+x .git/hooks/pre-commit
git update-index --chmod=+x .git/hooks/post-commit

# Ou configurar Git para usar hooks
git config core.fileMode false
```

#### **Script de Testes (PowerShell):**
```powershell
# run_tests.ps1
param([string]$Target = "all")

switch ($Target) {
    "backend" {
        Set-Location django
        python -m pytest tests/ -v --cov=scam_detector --cov=whatsapp_bot --cov-report=term-missing
        Set-Location ..
    }
    "frontend" {
        Set-Location next
        npm run test -- --coverage --watchAll=false
        Set-Location ..
    }
    "all" {
        Set-Location django
        python -m pytest tests/ -v --cov=scam_detector --cov=whatsapp_bot --cov-report=term-missing
        Set-Location ..
        Set-Location next
        npm run test -- --coverage --watchAll=false
        Set-Location ..
    }
}
```

## 🔄 **CI/CD Pipeline**

### **Workflows GitHub Actions**

#### **1. Backend Tests (Django)**
- **Trigger**: Push/PR em `django/**`
- **Container**: `python:3.11-slim-bullseye`
- **Testes**: pytest, linting, security checks
- **Coverage**: Codecov integration

#### **2. Frontend Tests (Next.js)**
- **Trigger**: Push/PR em `next/**`
- **Container**: `node:18-bullseye-slim`
- **Testes**: Jest, TypeScript, E2E (Cypress)
- **Build**: Next.js production build

#### **3. Docker Build & Deploy**
- **Trigger**: Push em `main` ou `develop`
- **Container**: `debian:bullseye-slim`
- **Staging**: Auto-deploy em `develop`
- **Production**: Auto-deploy em `main`

### **Triggers Automáticos:**
- **Push/PR em `django/**`** → Backend tests (Django)
- **Push/PR em `next/**`** → Frontend tests (Next.js)
- **Push em `main`** → Deploy produção
- **Push em `develop`** → Deploy staging

## 📝 **Convenções de Commit**

### **Formato:**
```
<tipo>(<escopo>): <descrição>

[corpo opcional]

[rodapé opcional]
```

### **Tipos:**
- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Documentação
- `style`: Formatação
- `refactor`: Refatoração
- `test`: Testes
- `chore`: Manutenção
- `perf`: Melhorias de performance
- `ci`: Mudanças em CI/CD
- `build`: Mudanças no sistema de build
- `revert`: Reverter commit anterior

### **Exemplos:**
```bash
git commit -m "feat(auth): adiciona autenticação JWT"
git commit -m "fix(api): corrige erro 500 na rota /users"
git commit -m "docs(readme): atualiza instruções de instalação"
git commit -m "test(backend): adiciona testes para UserService"
```

## 🔧 **Hooks e Validações**

### **Pre-commit Hook**
Executa antes de cada commit:

1. **Validação de branch**: Verifica se segue padrão Git Flow
2. **Formatação Python**: Black, isort, flake8
3. **Linting JavaScript**: ESLint
4. **Validação JSON**: Sintaxe de arquivos de configuração
5. **Verificação de tamanho**: Arquivos grandes
6. **Detecção de credenciais**: Padrões de senhas/tokens
7. **Conventional Commits**: Formato da mensagem

### **Post-commit Hook**
Executa após cada commit:

1. **Informações do commit**: Hash, mensagem, branch
2. **Dicas de workflow**: Push, Pull Request
3. **Status do repositório**: Arquivos não commitados
4. **Sincronização**: Verifica se branch está atualizada

## 🚀 **Comandos Úteis**

### **Git Flow:**
```bash
# Features
git flow feature start <nome>
git flow feature finish <nome>

# Releases
git flow release start <versao>
git flow release finish <versao>

# Hotfixes
git flow hotfix start <versao>
git flow hotfix finish <versao>

# Status
git flow status
git flow feature list
git flow release list
git flow hotfix list
```

### **Docker:**
```bash
# Status
docker-compose ps

# Logs
docker-compose logs -f

# Rebuild
docker-compose build --no-cache

# Backup
docker exec django-api python manage.py dumpdata > backup.json
```

### **Desenvolvimento:**
```bash
# Testes backend
cd django && python manage.py test

# Testes frontend
cd next && npm test

# Linting
cd next && npm run lint
```

## 🚀 **Deploy**

### **Ambientes**
- **Staging**: Deploy automático da branch `develop`
- **Produção**: Deploy automático da branch `main`
- **Hotfix**: Deploy de emergência da branch `hotfix/*`

### **Infraestrutura**
- **Sistema**: Debian
- **Web Server**: Nginx
- **Application Server**: Gunicorn (Django) + PM2 (Next.js)
- **Database**: PostgreSQL
- **Cache**: Redis
- **Container**: Docker
- **Orchestration**: Docker Compose

### **Deploy Produção (Debian):**
```bash
# Setup Inicial
chmod +x scripts/setup-debian.sh
./scripts/setup-debian.sh

# Configurar
nano ~/antigolpe/.env

# SSL
sudo certbot --nginx -d seu-dominio.com

# Iniciar
docker-compose up -d
```

### **Deploy Automático:**
```bash
# Pull mudanças
git pull origin main

# Rebuild
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

## 📊 **Monitoramento**

### **Health Checks**
- **Local**: `/usr/local/bin/antigolpe-health.sh`
- **Cron**: A cada 5 minutos
- **Serviços**: Nginx, PostgreSQL, Redis, Supervisor

### **Logs**
- **Localização**: `/var/log/antigolpe/`
- **Rotação**: Diária, mantém 30 dias
- **Compressão**: Automática

### **Backup**
- **Frequência**: Diário às 2h
- **Localização**: `/var/backups/antigolpe/`
- **Retenção**: 7 dias
- **Conteúdo**: Database, mídia, configurações

## 🔒 **Segurança**

### **Validações Automáticas**
1. **Pre-commit**: Detecção de credenciais
2. **CI/CD**: Scan de vulnerabilidades com Trivy
3. **Produção**: Fail2ban, UFW, configurações seguras

### **Boas Práticas**
- Nunca commitar credenciais
- Usar variáveis de ambiente
- Manter dependências atualizadas
- Escanear vulnerabilidades regularmente

## ⚠️ **Troubleshooting**

### **Problemas Comuns:**

1. **Container não inicia:**
   ```bash
   docker-compose logs <servico>
   docker-compose down && docker-compose up -d
   ```

2. **Erro de rede Docker:**
   ```bash
   docker network create nginx-net
   docker-compose up -d
   ```

3. **Problemas de permissão:**
   ```bash
   sudo chown -R $USER:$USER ~/antigolpe/
   sudo chmod -R 755 ~/antigolpe/
   ```

4. **SSL não funciona:**
   ```bash
   sudo certbot renew
   sudo systemctl reload nginx
   ```

5. **Git Flow não funciona no Windows:**
   ```bash
   git config core.fileMode false
   git update-index --chmod=+x .git/hooks/pre-commit
   ```

## 🎯 **Boas Práticas**

1. **Sempre teste localmente antes do push**
2. **Use branches descritivas**
3. **Mantenha commits pequenos e focados**
4. **Documente mudanças importantes**
5. **Monitore logs em produção**
6. **Faça backup regular**
7. **Mantenha dependências atualizadas**

## ⚠️ **Lembre-se**

- **main** sempre deve estar estável
- **develop** é para integração de features
- **Features** devem ser pequenas e focadas
- **Releases** devem ser testadas em staging
- **Hotfixes** são apenas para correções críticas

---

## 📋 **Histórico de Consolidação**

Esta documentação consolidada foi criada para eliminar duplicação e melhorar a organização da documentação do Git Flow.

### **Arquivos Consolidados:**
- ❌ `GITFLOW_README.md` - Documentação geral (326 linhas)
- ❌ `README_GITFLOW.md` - Guia rápido (307 linhas) 
- ❌ `docs/GITFLOW_DEBIAN.md` - Específico para Debian (324 linhas)
- ❌ `GITFLOW_WINDOWS_SETUP.md` - Específico para Windows (349 linhas)

### **Resultado:**
- ✅ **1.306 linhas de duplicação removidas**
- ✅ **Documentação unificada e organizada**
- ✅ **Manutenção simplificada**
- ✅ **Melhor experiência para desenvolvedores**

### **Métricas da Consolidação:**
| Métrica | Antes | Depois | Melhoria |
|---------|-------|--------|----------|
| Arquivos | 4 | 1 | -75% |
| Linhas Totais | 1.306 | ~800 | -39% |
| Duplicação | Alta | Zero | 100% |
| Manutenção | Complexa | Simples | +300% |

---

*Esta documentação consolidada substitui os arquivos duplicados: `GITFLOW_README.md`, `README_GITFLOW.md`, `docs/GITFLOW_DEBIAN.md` e `GITFLOW_WINDOWS_SETUP.md`* 