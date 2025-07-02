# Documentação do Projeto Django - AntiGolpe

## 1. Visão Geral

O backend do projeto AntiGolpe é uma aplicação Django robusta projetada para fornecer a lógica de negócios principal para o sistema de detecção de golpes. Ele lida com o processamento de mensagens, integração com serviços de terceiros (OpenAI, Twilio, Telegram, Firebase, Stripe), gerenciamento de usuários e exposição de uma API para o frontend Next.js.

## 2. Estrutura do Projeto

O projeto Django é dividido em dois aplicativos principais:

- **`scam_detector`**: O núcleo da funcionalidade de detecção de golpes.
- **`whatsapp_bot`**: Lida com o gerenciamento de usuários, autenticação, webhooks e a configuração geral do projeto.

### 2.1. Aplicativo `scam_detector`

#### 2.1.1. Modelos (`models.py`)

- **`AppSetting`**: Armazena as configurações do aplicativo no formato chave-valor (por exemplo, nome do modelo da OpenAI, prompt do sistema).
- **`PromptTemplate`**: Gerencia os modelos de prompt usados para as solicitações da API da OpenAI.

#### 2.1.2. Serviços (`services/`)

- **`MessageProcessor`**: Orquestra o fluxo de análise de mensagens. Ele extrai links, chama o `OpenAIService` e envia respostas via `TwilioService` ou `TelegramService`.
- **`OpenAIService`**: Integra-se com a API da OpenAI para analisar a segurança dos links.
- **`TwilioService`**: Lida com o envio de mensagens via Twilio.
- **`TelegramService`**: Lida com o envio de mensagens via Telegram.
- **`WhatsappService`**: Um serviço alternativo para enviar mensagens via API do WhatsApp (Meta), atualmente não utilizado no fluxo principal.

#### 2.1.3. Admin (`admin.py`)

Configura a interface de administração do Django para os modelos `AppSetting` e `PromptTemplate`, permitindo o gerenciamento fácil dessas configurações.

### 2.2. Aplicativo `whatsapp_bot`

#### 2.2.1. Modelos (`models.py`)

- **`Plan`**: Define os planos de assinatura (por exemplo, Gratuito, Básico, Profissional).
- **`UserProfile`**: Armazena os dados do perfil do usuário, incluindo UID do Firebase, informações do plano, IDs do Stripe e Telegram.
- **`Searchs`**: Rastreia o uso de pesquisa do usuário em relação aos limites do plano.
- **`CodeAssert`**: Armazena códigos de verificação para validação do número de telefone.
- **`User_Error`**: Registra erros específicos do usuário para fins de depuração.

#### 2.2.2. Serviços (`services.py`)

- **`FirebaseService`**: Lida com a verificação de tokens do Firebase e o gerenciamento de cookies de sessão.
- **`UserProfileService`**: Gerencia as operações CRUD para perfis de usuário.
- **`PlanService`**: Gerencia os planos de assinatura.

#### 2.2.3. Views (`views.py`)

- **Autenticação**: Endpoints para registro, login (incluindo login com o Google) e logout de usuários usando a autenticação do Firebase.
- **Webhooks**: Endpoints para receber e processar webhooks do Telegram e do Stripe.
- **Gerenciamento de Usuário**: Endpoints para que os usuários atualizem seus perfis (por exemplo, ID de chat do Telegram, nome de usuário).
- **Pagamentos**: Um endpoint para criar sessões de checkout do Stripe para assinaturas.

#### 2.2.4. URLs (`urls.py`)

Define as rotas para todas as views na aplicação `whatsapp_bot`, servindo como o principal arquivo de configuração de URL para o projeto.

#### 2.2.5. Utilitários (`utils.py`)

Fornece funções auxiliares para criptografia/descriptografia de dados, hash de números de telefone e formatação de números de telefone.

## 3. Fluxos de Trabalho Principais

### 3.1. Análise de Link (via Telegram)

1. O usuário envia uma mensagem com um link para o bot do Telegram.
2. O `telegram_webhook` recebe a mensagem.
3. A view valida o usuário e seu limite de pesquisa.
4. A mensagem é passada para o `MessageProcessor`.
5. O `MessageProcessor` extrai o link e o envia para o `OpenAIService`.
6. O `OpenAIService` analisa o link usando a API da OpenAI.
7. O `MessageProcessor` envia o resultado da análise de volta ao usuário via `TelegramService`.

### 3.2. Registro e Login de Usuário

1. O usuário se registra ou faz login através do frontend Next.js.
2. O frontend obtém um token do Firebase.
3. O token é enviado para o endpoint de registro ou login apropriado no backend do Django.
4. O `FirebaseService` verifica o token.
5. O `UserProfileService` cria ou recupera o perfil do usuário.
6. Um cookie de sessão é criado e retornado ao frontend para autenticar as solicitações subsequentes.

### 3.3. Gerenciamento de Assinatura (via Stripe)

1. O usuário seleciona um plano de assinatura no frontend.
2. O frontend solicita uma sessão de checkout do backend.
3. O backend cria uma sessão de checkout do Stripe e retorna a URL para o frontend.
4. O usuário conclui o pagamento no Stripe.
5. O `stripe_webhook` recebe eventos do Stripe (por exemplo, `checkout.session.completed`, `customer.subscription.created`).
6. O webhook atualiza o plano do usuário e o status da assinatura no banco de dados.

## 4. Configuração e Variáveis de Ambiente

O projeto depende de várias variáveis de ambiente para se integrar com serviços de terceiros. Essas variáveis devem ser definidas em um arquivo `.env` no diretório raiz do projeto Django.

- **Banco de Dados**: `SUPABASE_USER`, `SUPABASE_PASSWORD`, `SUPABASE_HOST`, `SUPABASE_PORT`, `SUPABASE_DATABASE_NAME`
- **Django**: `SECRET_KEY_PROD`
- **Firebase**: `FIREBASE_SERVICE_ACCOUNT_PATH`
- **OpenAI**: `OPENAI_API_KEY`
- **Stripe**: `STRIPE_SIGNATURE`, `STRIPE_SECRET_KEY`
- **Telegram**: `TELEGRAM_ACCESS_TOKEN`, `TELEGRAM_WEBHOOK_URL`
- **Twilio**: `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_PHONE_NUMBER`
- **Criptografia**: `FERNET_KEY`

Consulte o arquivo `whatsapp_bot/settings.py` para obter uma lista completa das variáveis de ambiente e suas utilizações.
