#!/bin/bash

# Script de Inicialização do Git Flow
# AntiGolpe - Git Flow Setup

set -e

echo "🚀 Inicializando Git Flow para AntiGolpe..."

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

# Verificar se estamos no diretório correto
if [ ! -f "docker-compose.yml" ]; then
    print_error "Execute este script na raiz do projeto AntiGolpe"
    exit 1
fi

# Verificar se Git Flow está instalado
if ! command -v git-flow &> /dev/null; then
    print_warning "Git Flow não está instalado. Instalando..."
    
    # Detectar sistema operacional
    if [[ "$OSTYPE" == "linux-gnu"* ]]; then
        # Linux
        if command -v apt-get &> /dev/null; then
            sudo apt-get update
            sudo apt-get install -y git-flow
        elif command -v yum &> /dev/null; then
            sudo yum install -y git-flow
        else
            print_error "Não foi possível instalar Git Flow automaticamente"
            print_info "Instale manualmente: https://github.com/nvie/gitflow"
            exit 1
        fi
    elif [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS
        if command -v brew &> /dev/null; then
            brew install git-flow
        else
            print_error "Homebrew não encontrado. Instale: https://brew.sh"
            exit 1
        fi
    else
        print_error "Sistema operacional não suportado"
        exit 1
    fi
fi

# Verificar se estamos em um repositório Git
if [ ! -d ".git" ]; then
    print_error "Este diretório não é um repositório Git"
    exit 1
fi

# Verificar se a branch main existe
if ! git show-ref --verify --quiet refs/heads/main; then
    print_error "Branch 'main' não existe"
    print_info "Crie a branch main primeiro: git checkout -b main"
    exit 1
fi

# Inicializar Git Flow
print_info "Inicializando Git Flow..."
git flow init -d

print_success "Git Flow inicializado com sucesso!"

# Configurar hooks
print_info "Configurando Git hooks..."
chmod +x .git/hooks/pre-commit

# Criar branch develop se não existir
if ! git show-ref --verify --quiet refs/heads/develop; then
    print_info "Criando branch develop..."
    git checkout -b develop
    git push -u origin develop
    git checkout main
fi

# Configurar proteções de branch (GitHub)
print_info "Configurando proteções de branch..."

print_warning "⚠️  Configure manualmente as proteções no GitHub:"
echo ""
echo "1. Vá para Settings > Branches"
echo "2. Adicione rule para 'main':"
echo "   - Require pull request reviews before merging"
echo "   - Require status checks to pass before merging"
echo "   - Include administrators"
echo ""
echo "3. Adicione rule para 'develop':"
echo "   - Require pull request reviews before merging"
echo "   - Require status checks to pass before merging"
echo "   - Include administrators"
echo ""

# Configurar aliases úteis
print_info "Configurando aliases Git..."
git config alias.feature "flow feature"
git config alias.release "flow release"
git config alias.hotfix "flow hotfix"
git config alias.finish "flow finish"

print_success "Aliases configurados:"
echo "  git feature start <nome>"
echo "  git feature finish <nome>"
echo "  git release start <versao>"
echo "  git release finish <versao>"
echo "  git hotfix start <versao>"
echo "  git hotfix finish <versao>"

# Criar arquivo de documentação local
print_info "Criando documentação local..."
cat > GITFLOW_LOCAL.md << 'EOF'
# Git Flow - AntiGolpe (Local)

## 🚀 Comandos Rápidos

### Features
```bash
# Criar nova feature
git feature start nome-da-feature

# Finalizar feature
git feature finish nome-da-feature
```

### Releases
```bash
# Criar release
git release start v1.2.0

# Finalizar release
git release finish v1.2.0
```

### Hotfixes
```bash
# Criar hotfix
git hotfix start v1.2.1

# Finalizar hotfix
git hotfix finish v1.2.1
```

## 📋 Fluxo de Trabalho

1. **Desenvolvimento**: `develop` branch
2. **Features**: `feature/nome-da-feature`
3. **Releases**: `release/v1.2.0`
4. **Hotfixes**: `hotfix/v1.2.1`
5. **Produção**: `main` branch

## 🔧 Comandos Úteis

```bash
# Ver status
git status

# Ver branches
git branch -a

# Ver commits
git log --oneline --graph

# Ver diferenças
git diff develop
```

## ⚠️ Lembre-se

- Sempre faça pull antes de começar uma feature
- Teste localmente antes de fazer push
- Use mensagens de commit descritivas
- Faça code review antes de merge
EOF

print_success "Documentação local criada: GITFLOW_LOCAL.md"

# Verificar configuração
print_info "Verificando configuração..."
echo ""
echo "📊 Status atual:"
echo "  Branch atual: $(git branch --show-current)"
echo "  Branches:"
git branch -a
echo ""
echo "🔧 Configuração Git Flow:"
git config --list | grep gitflow || echo "  Configuração padrão"

print_success "🎉 Git Flow configurado com sucesso!"
echo ""
print_info "📋 Próximos passos:"
echo "1. Configure as proteções de branch no GitHub"
echo "2. Leia a documentação: GITFLOW_LOCAL.md"
echo "3. Comece uma feature: git feature start minha-feature"
echo ""
print_info "📚 Documentação completa: docs/GITFLOW_DEBIAN.md" 