# Documentação de Testes - Projeto AntiGolpe

Este documento descreve a implementação de testes para o projeto AntiGolpe, seguindo o plano de testes estabelecido.

## 📋 Visão Geral

A implementação de testes foi estruturada seguindo as melhores práticas e o plano de testes definido, cobrindo:

- **Backend (Django)**: Testes unitários, de integração e de serviços
- **Frontend (Next.js)**: Testes de componentes, hooks e E2E
- **Infraestrutura**: Configuração de ferramentas e CI/CD

## 🏗️ Estrutura Implementada

### Backend (Django)

```
django/
├── tests/
│   ├── conftest.py              # Configuração pytest e fixtures
│   ├── unit/
│   │   ├── test_models.py       # Testes de modelos
│   │   └── test_services.py     # Testes de serviços
│   └── integration/
│       └── test_apis.py         # Testes de APIs
├── requirements-test.txt        # Dependências de teste
└── pytest.ini                  # Configuração pytest
```

### Frontend (Next.js)

```
next/
├── __tests__/
│   ├── components/
│   │   └── Button.test.tsx      # Testes de componentes
│   └── hooks/
│       └── useCountdownTimer.test.ts
├── cypress/
│   ├── e2e/
│   │   └── landing-page.cy.ts   # Testes E2E
│   └── cypress.config.ts        # Configuração Cypress
├── jest.config.js               # Configuração Jest
├── jest.setup.js                # Setup Jest
└── package.json                 # Dependências atualizadas
```

## 🚀 Como Executar os Testes

### Script Automatizado

Use o script `run_tests.sh` para executar todos os testes:

```bash
# Executar todos os testes
./run_tests.sh

# Executar apenas testes do backend
./run_tests.sh backend

# Executar apenas testes do frontend
./run_tests.sh frontend

# Ver ajuda
./run_tests.sh help
```

### Execução Manual

#### Backend (Django)

```bash
cd django

# Instalar dependências de teste
pip install -r requirements-test.txt

# Executar todos os testes
python -m pytest tests/ -v

# Executar testes com cobertura
python -m pytest tests/ -v --cov=scam_detector --cov=whatsapp_bot --cov-report=html

# Executar testes específicos
python -m pytest tests/unit/test_models.py -v
python -m pytest tests/integration/test_apis.py -v

# Executar testes por marcadores
python -m pytest -m "unit" -v
python -m pytest -m "integration" -v
python -m pytest -m "not slow" -v
```

#### Frontend (Next.js)

```bash
cd next

# Instalar dependências
npm install

# Executar testes unitários
npm run test

# Executar testes com cobertura
npm run test:coverage

# Executar testes em modo watch
npm run test:watch

# Executar testes E2E (requer servidor rodando)
npm run dev &  # Em outro terminal
npm run test:e2e
```

## 📊 Cobertura de Código

### Backend
- **Meta**: 80% de cobertura mínima
- **Ferramenta**: pytest-cov
- **Relatórios**: HTML, XML, console

### Frontend
- **Meta**: 80% de cobertura mínima
- **Ferramenta**: Jest
- **Relatórios**: HTML, console

## 🧪 Tipos de Testes Implementados

### 1. Testes de Modelos (Backend)

#### AppSetting (scam_detector)
- ✅ Criação de configurações
- ✅ Validação de unicidade de chave
- ✅ Validação de chaves vazias
- ✅ Validação de valores longos
- ✅ Caracteres especiais na chave

#### PromptTemplate (scam_detector)
- ✅ Criação de templates
- ✅ Validação de unicidade de nome
- ✅ Múltiplos prompts ativos
- ✅ Templates com placeholders
- ✅ Ordenação por nome
- ✅ Timestamps automáticos

#### Plan (whatsapp_bot)
- ✅ Criação de planos
- ✅ Diferentes moedas
- ✅ Limites de busca
- ✅ Relacionamento com UserProfile

#### UserProfile (whatsapp_bot)
- ✅ Criação de perfis
- ✅ Unicidade do firebase_uid
- ✅ Diferentes tipos de usuário
- ✅ Integração Stripe
- ✅ Chat_id do Telegram
- ✅ Idiomas suportados

#### Searchs, CodeAssert, User_Error (whatsapp_bot)
- ✅ Criação e relacionamentos
- ✅ Ordenação e limites
- ✅ Expiração e status
- ✅ Timestamps automáticos

### 2. Testes de Serviços (Backend)

#### OpenAIService
- ✅ Inicialização e configuração
- ✅ Análise de links
- ✅ Prompts personalizados
- ✅ Tratamento de erros
- ✅ Rate limiting
- ✅ Diferentes modelos
- ✅ Fallback para prompts padrão

#### MessageProcessor
- ✅ Processamento de mensagens
- ✅ Extração de links
- ✅ URLs malformadas
- ✅ Múltiplos links
- ✅ Rate limiting por usuário
- ✅ Formato Telegram

#### TelegramService
- ✅ Inicialização
- ✅ Envio de mensagens
- ✅ Diferentes tipos de mensagem
- ✅ Tratamento de erros
- ✅ Webhook de recebimento

#### UserProfileService e PlanService
- ✅ CRUD de perfis e planos
- ✅ Busca por diferentes critérios
- ✅ Atualização de dados
- ✅ Relacionamentos

### 3. Testes de APIs (Backend)

#### Autenticação
- ✅ Registro de usuário
- ✅ Login/logout
- ✅ Verificação de sessão
- ✅ Middleware de autenticação

#### Gerenciamento de Usuário
- ✅ CRUD de perfis
- ✅ Validação de dados
- ✅ Atualização de informações

#### Pagamentos
- ✅ Criação de sessão de checkout
- ✅ Cancelamento de assinatura
- ✅ Upgrade/downgrade de plano
- ✅ Histórico de pagamentos

### 4. Testes de Componentes (Frontend)

#### Button Component
- ✅ Renderização com texto
- ✅ Eventos de clique
- ✅ Variantes e tamanhos
- ✅ Estado desabilitado
- ✅ Renderização como link
- ✅ Classes customizadas

### 5. Testes de Hooks (Frontend)

#### useCountdownTimer
- ✅ Inicialização correta
- ✅ Controle de timer (start/stop/pause/resume)
- ✅ Decremento de tempo
- ✅ Reset para valor inicial
- ✅ Parada em zero
- ✅ Callback de conclusão
- ✅ Formatação de tempo

### 6. Testes E2E (Frontend)

#### Landing Page
- ✅ Exibição de elementos principais
- ✅ Navegação responsiva
- ✅ Links funcionais
- ✅ Carregamento de imagens
- ✅ Responsividade mobile

## 🔧 Ferramentas Configuradas

### Backend
- **pytest**: Framework de testes
- **pytest-django**: Integração com Django
- **pytest-cov**: Cobertura de código
- **factory-boy**: Fixtures de teste
- **faker**: Dados fake
- **responses**: Mock de APIs externas
- **pytest-mock**: Mocking

### Frontend
- **Jest**: Framework de testes
- **@testing-library/react**: Testes de componentes
- **@testing-library/jest-dom**: Matchers adicionais
- **@testing-library/user-event**: Interações de usuário
- **msw**: Mock service worker
- **cypress**: Testes E2E

## 📈 Métricas e Relatórios

### Cobertura de Código
- Relatórios HTML gerados em `django/htmlcov/` e `next/coverage/`
- Relatórios XML para integração com CI/CD
- Console com detalhes de linhas não cobertas

### Performance
- Tempo de execução dos testes
- Número de testes por categoria
- Falhas e sucessos

## 🚨 Próximos Passos

### Fase 2 - Melhorias e Expansão
1. **Implementar testes de segurança**
   - Validação de entrada
   - SQL injection
   - XSS
   - CSRF

2. **Implementar testes de performance**
   - Teste de carga
   - Teste de concorrência
   - Benchmark de consultas

3. **Implementar testes de acessibilidade**
   - Navegação por teclado
   - Leitores de tela
   - Contraste de cores

4. **Configurar CI/CD**
   - GitHub Actions
   - Deploy automático
   - Relatórios automáticos

### Fase 3 - Manutenção
1. **Revisão mensal dos testes**
2. **Atualização de dependências**
3. **Documentação contínua**
4. **Treinamento da equipe**

## 📝 Notas Importantes

1. **Dependências**: As dependências de teste devem ser instaladas antes de executar os testes
2. **Banco de Dados**: Os testes usam banco de dados de teste separado
3. **Mocks**: APIs externas são mockadas para evitar dependências externas
4. **Cobertura**: Meta mínima de 80% deve ser mantida
5. **Performance**: Testes devem executar em menos de 5 minutos

## 🤝 Contribuição

Para adicionar novos testes:

1. Siga a estrutura de diretórios estabelecida
2. Use as fixtures e factories existentes
3. Adicione marcadores apropriados aos testes
4. Mantenha a cobertura de código acima de 80%
5. Documente novos testes neste README

---

**Última atualização**: Janeiro 2025
**Versão**: 1.0.0 