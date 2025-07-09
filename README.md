# Projeto AntiGolpe

Sistema para análise automatizada de links suspeitos recebidos via WhatsApp, integrando Twilio, OpenAI, Firebase Auth e Stripe.

## Visão Geral

O AntiGolpe recebe mensagens via webhook do Twilio, extrai links, utiliza a OpenAI para análise, gerencia perfis de usuário autenticados via Firebase e oferece planos pagos via Stripe.

## Estrutura do Projeto

- `django/`: Backend principal (Django)
  - `scam_detector/`: Lógica de detecção de golpes, integração OpenAI, Twilio, modelos e admin
  - `whatsapp_bot/`: Views, autenticação, perfis de usuário, integração Firebase/Stripe
  - `docs/`: Documentação detalhada dos componentes
- `next/`: Frontend (Next.js)
- `infra/`: Arquivos de infraestrutura (Docker, Nginx)
- `php/`: Scripts auxiliares/legado

## Como configurar e executar

### Pré-requisitos

- Python 3.10+
- Node.js (para frontend)
- Docker (opcional)
- Conta Twilio, OpenAI, Firebase, Stripe

### Instalação

1. Instale as dependências Python:
    ```sh
    pip install -r requirements.txt
    ```
2. Configure as variáveis de ambiente em `django/.env`:
    ```
    TWILIO_ACCOUNT_SID=...
    TWILIO_AUTH_TOKEN=...
    TWILIO_PHONE_NUMBER=...
    OPENAI_API_KEY=...
    WHATSAPP_ACCESS_TOKEN=...
    WHATSAPP_PHONE_NUMBER_ID=...
    FERNET_KEY=...
    FIREBASE_CREDENTIALS_PATH=...
    STRIPE_API_KEY=...
    ```
3. Execute as migrações:
    ```sh
    python manage.py migrate
    ```
4. Crie um superusuário:
    ```sh
    python manage.py createsuperuser
    ```
5. Inicie o servidor de desenvolvimento:
    ```sh
    python manage.py runserver
    ```

### Webhooks

- Configure o webhook do Twilio para apontar para `/twilio/webhook/`
- Configure o webhook do Stripe para `/stripe/webhook/`

### Produção

- Use Gunicorn/uWSGI + Nginx
- Configure variáveis de ambiente seguras
- Proteja endpoints de teste e admin

## Documentação

A documentação detalhada está em [django/docs/](django/docs/):

- [README.md](docs/README.md): Visão geral e fluxo do sistema
- [scam_detector_admin.md](docs/scam_detector_admin.md): Admin Django
- [scam_detector_models.md](docs/scam_detector_models.md): Modelos de dados
- [whatsapp_bot_views.md](docs/whatsapp_bot_views.md): Endpoints/views
- [whatsapp_bot_utils.md](docs/whatsapp_bot_utils.md): Funções utilitárias
- [whatsapp_bot_services.md](docs/whatsapp_bot_services.md): Serviços de negócio

## Git Flow e Desenvolvimento

Para contribuir com o projeto, siga o Git Flow implementado:

### Setup Inicial
```bash
# Configurar Git Flow
chmod +x scripts/init-gitflow.sh
./scripts/init-gitflow.sh
```

### Fluxo de Trabalho
1. Crie uma feature: `git flow feature start nome-da-feature`
2. Desenvolva e teste localmente
3. Faça commits seguindo as convenções: `git commit -m "feat: descrição"`
4. Finalize a feature: `git flow feature finish nome-da-feature`
5. Crie um Pull Request para `develop`

### Documentação Completa
- [Git Flow](docs/GITFLOW.md): Documentação completa do fluxo de desenvolvimento
- [Testes](TESTES_README.md): Guia de testes e qualidade de código

## Como contribuir

1. Configure o Git Flow seguindo a documentação
2. Crie uma feature branch para sua funcionalidade
3. Siga as convenções de commit e estilo do projeto
4. Execute os testes localmente
5. Envie um Pull Request para `develop`
6. Aguarde revisão e aprovação dos checks automáticos

---

Consulte a [documentação detalhada](docs/README.md) para informações completas sobre fluxo, variáveis, segurança