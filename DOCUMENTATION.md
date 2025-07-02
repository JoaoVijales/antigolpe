
# Documentação do Projeto AntiGolpe

## Visão Geral

O AntiGolpe é um sistema de detecção de golpes projetado para analisar links suspeitos enviados por meio de plataformas de mensagens como WhatsApp e Telegram. O sistema utiliza inteligência artificial para avaliar a segurança dos links e alertar os usuários sobre possíveis ameaças.

A arquitetura do projeto é dividida em duas partes principais:

- **Backend (Django)**: Responsável pela lógica de negócios, processamento de mensagens, integração com serviços de terceiros e gerenciamento de dados.
- **Frontend (Next.js)**: Fornece a interface do usuário para o sistema, permitindo que os usuários se registrem, gerenciem suas contas e visualizem os resultados da análise.

## Arquitetura do Backend

O backend é construído com o framework Django e é composto por dois aplicativos principais: `scam_detector` e `whatsapp_bot`.

### Aplicativo `scam_detector`

Este aplicativo contém o núcleo da funcionalidade de detecção de golpes.

- **Modelos**:
    - `AppSetting`: Armazena as configurações do aplicativo.
    - `PromptTemplate`: Gerencia os modelos de prompt usados para interagir com a API da OpenAI.

- **Serviços**:
    - `MessageProcessor`: Orquestra o processo de análise de mensagens. Ele extrai links das mensagens, invoca o `OpenAIService` para análise e usa o `TwilioService` ou `TelegramService` para enviar a resposta ao usuário.
    - `OpenAIService`: Integra-se com a API da OpenAI para analisar a segurança dos links. Ele usa um `PromptTemplate` ativo para construir a solicitação para a API.
    - `TwilioService`: Envia mensagens para os usuários via Twilio.
    - `TelegramService`: Envia mensagens para os usuários via Telegram.

### Aplicativo `whatsapp_bot`

Este aplicativo lida com o gerenciamento de usuários, autenticação e webhooks.

- **Modelos**:
    - `Plan`: Define os diferentes planos de assinatura disponíveis para os usuários.
    - `UserProfile`: Armazena informações do perfil do usuário, incluindo seu UID do Firebase, plano de assinatura e IDs do Stripe e Telegram.
    - `Searchs`: Rastreia o número de pesquisas que um usuário realizou.
    - `CodeAssert`: Armazena códigos de verificação para validação do número de telefone.
    - `User_Error`: Registra quaisquer erros encontrados durante o uso do aplicativo.

- **Serviços**:
    - `FirebaseService`: Lida com a verificação de tokens do Firebase e a criação de cookies de sessão para autenticação do usuário.
    - `UserProfileService`: Gerencia as operações CRUD (Criar, Ler, Atualizar, Excluir) para perfis de usuário.
    - `PlanService`: Gerencia os planos de assinatura.

- **Views**:
    - **Autenticação**: Um conjunto de views para lidar com o registro, login e logout de usuários usando a autenticação do Firebase.
    - **Webhooks**:
        - `telegram_webhook`: Processa as mensagens recebidas do Telegram.
        - `stripe_webhook`: Lida com eventos do Stripe para gerenciar o status da assinatura do usuário.
        - `twilio_webhook` (atualmente comentado): Projetado para processar mensagens recebidas do Twilio.
    - **Gerenciamento de Usuário**: Views para permitir que os usuários atualizem suas informações de perfil, como seu ID de chat do Telegram ou nome de usuário.
    - **Pagamentos**: Uma view para criar uma sessão de checkout do Stripe, permitindo que os usuários se inscrevam em um plano.

## Arquitetura do Frontend

O frontend é construído com Next.js e fornece uma interface de usuário moderna e responsiva para o sistema AntiGolpe. A estrutura do código do frontend está organizada da seguinte forma:

- `src/app`: Contém as páginas e rotas principais do aplicativo.
- `src/components`: Contém componentes de UI reutilizáveis.
- `src/context`: Contém os contextos globais do React, como o contexto de autenticação.
- `src/hooks`: Contém hooks customizados do React.
- `src/lib`: Contém funções utilitárias e integrações com bibliotecas de terceiros.
- `src/services`: Contém serviços para comunicação com o backend.
- `src/styles`: Contém os estilos globais e temas do aplicativo.

## Fluxo de Trabalho

1. Um usuário envia uma mensagem contendo um link para o bot AntiGolpe no WhatsApp ou Telegram.
2. O webhook correspondente (`twilio_webhook` ou `telegram_webhook`) recebe a mensagem.
3. O webhook valida o usuário e encaminha a mensagem para o `MessageProcessor`.
4. O `MessageProcessor` extrai o link da mensagem e o envia para o `OpenAIService` para análise.
5. O `OpenAIService` usa a API da OpenAI para determinar se o link é seguro ou malicioso.
6. O `MessageProcessor` recebe o resultado da análise e envia uma resposta ao usuário através do serviço de mensagens apropriado (Twilio ou Telegram).

## Configuração e Instalação

Consulte os arquivos `README.md` nos diretórios `django` e `next` para obter instruções detalhadas sobre como configurar e executar o backend e o frontend, respectivamente.
