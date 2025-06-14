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

## Como contribuir

1. Faça um fork do repositório
2. Crie uma branch para sua feature/correção
3. Siga as diretrizes de estilo do projeto
4. Envie um Pull Request
5. Aguarde revisão

---

Consulte a [documentação detalhada](docs/README.md) para informações completas sobre fluxo, variáveis, segurança