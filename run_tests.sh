#!/bin/bash

# Script para executar todos os testes do projeto AntiGolpe
# Uso: ./run_tests.sh [backend|frontend|all]

set -e

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Função para imprimir mensagens coloridas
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

# Função para executar testes do backend
run_backend_tests() {
    print_message "Executando testes do backend..."
    
    cd django
    
    # Verifica se as dependências estão instaladas
    if [ ! -f "requirements-test.txt" ]; then
        print_error "Arquivo requirements-test.txt não encontrado!"
        exit 1
    fi
    
    # Instala dependências de teste se necessário
    if ! pip show pytest-cov > /dev/null 2>&1; then
        print_message "Instalando dependências de teste..."
        pip install -r requirements-test.txt
    fi
    
    # Executa os testes
    print_message "Executando testes unitários..."
    python -m pytest tests/unit/ -v --cov=scam_detector --cov=whatsapp_bot --cov-report=term-missing
    
    print_message "Executando testes de integração..."
    python -m pytest tests/integration/ -v --cov=scam_detector --cov=whatsapp_bot --cov-report=term-missing
    
    print_message "Executando todos os testes do backend..."
    python -m pytest tests/ -v --cov=scam_detector --cov=whatsapp_bot --cov-report=html:htmlcov --cov-report=term-missing
    
    print_success "Testes do backend concluídos!"
    cd ..
}

# Função para executar testes do frontend
run_frontend_tests() {
    print_message "Executando testes do frontend..."
    
    cd next
    
    # Verifica se o node_modules existe
    if [ ! -d "node_modules" ]; then
        print_message "Instalando dependências do frontend..."
        npm install
    fi
    
    # Executa testes unitários
    print_message "Executando testes unitários..."
    npm run test -- --coverage --watchAll=false
    
    # Executa testes E2E se o servidor estiver rodando
    if curl -s http://localhost:3000 > /dev/null 2>&1; then
        print_message "Executando testes E2E..."
        npm run test:e2e
    else
        print_warning "Servidor não está rodando. Pule os testes E2E."
        print_message "Para executar testes E2E, inicie o servidor com: npm run dev"
    fi
    
    print_success "Testes do frontend concluídos!"
    cd ..
}

# Função para executar todos os testes
run_all_tests() {
    print_message "Executando todos os testes do projeto..."
    
    run_backend_tests
    run_frontend_tests
    
    print_success "Todos os testes foram executados com sucesso!"
}

# Função para mostrar ajuda
show_help() {
    echo "Uso: $0 [backend|frontend|all|help]"
    echo ""
    echo "Opções:"
    echo "  backend   - Executa apenas os testes do backend (Django)"
    echo "  frontend  - Executa apenas os testes do frontend (Next.js)"
    echo "  all       - Executa todos os testes (padrão)"
    echo "  help      - Mostra esta mensagem de ajuda"
    echo ""
    echo "Exemplos:"
    echo "  $0 backend"
    echo "  $0 frontend"
    echo "  $0 all"
}

# Verifica argumentos
case "${1:-all}" in
    "backend")
        run_backend_tests
        ;;
    "frontend")
        run_frontend_tests
        ;;
    "all")
        run_all_tests
        ;;
    "help"|"-h"|"--help")
        show_help
        ;;
    *)
        print_error "Opção inválida: $1"
        show_help
        exit 1
        ;;
esac

print_success "Execução de testes finalizada!" 