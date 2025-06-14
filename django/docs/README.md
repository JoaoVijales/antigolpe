# Documentação do Projeto AntiGolpe

Este diretório contém a documentação técnica do projeto AntiGolpe, um bot de WhatsApp focado na detecção de links fraudulentos e maliciosos utilizando inteligência artificial (OpenAI).

O projeto é composto por duas aplicações principais em Django:

- **`whatsapp_bot`**: Responsável por configurar o webhook do **Twilio** para receber mensagens do WhatsApp, gerenciar perfis de usuário e autenticação básica.
- **`scam_detector`**: Contém a lógica principal para processar mensagens, extrair links e interagir com a API da OpenAI para análise, gerenciar configurações e templates de prompt, e enviar respostas via **Twilio**.

## Fluxo de Mensagem (via Twilio)

Uma mensagem recebida via WhatsApp (Twilio) segue o seguinte fluxo:

1.  A mensagem chega ao endpoint de webhook configurado no painel do Twilio, que aponta para a view `twilio_webhook` na aplicação `whatsapp_bot` (`whatsapp_bot/views.py`).
2.  Na view `twilio_webhook`, é realizada a validação se o remetente é um usuário cadastrado, verificando o `UserProfile` (`whatsapp_bot/models.py`) com base no hash do número de telefone (gerado usando funções utilitárias de `whatsapp_bot/utils.py`). Mensagens de usuários não cadastrados são ignoradas.
3.  Se o usuário for validado, a view `twilio_webhook` delega o processamento da mensagem para a classe `MessageProcessor` (`scam_detector/services/message_processor.py`).
4.  O `MessageProcessor` extrai links da mensagem de texto e tenta formatar o número do remetente para E.164.
5.  Se um link é encontrado, o `MessageProcessor` utiliza a classe `OpenAIService` (`scam_detector/services/openai_service.py`) para enviar o link para análise pela API da OpenAI, usando um template de prompt ativo (`scam_detector/models.py`) e a ferramenta `web_search_preview` (se configurada).
6.  A resposta da análise da OpenAI é recebida pelo `MessageProcessor`.
7.  O `MessageProcessor` utiliza a classe `TwilioService` (`scam_detector/services/twilio_service.py`) para enviar a resposta de volta ao usuário via API do Twilio.

## Autenticação e Perfil de Usuário

O projeto inclui um fluxo de verificação de número de telefone integrado com Firebase Auth:

1.  Um aplicativo cliente (não parte deste repositório) obtém um token de autenticação do Firebase para o usuário.
2.  O aplicativo cliente envia o token do Firebase e o número de telefone do usuário para o endpoint `/auth/verify-phone/` (`whatsapp_bot/views.py`).
3.  A view `verify_phone_view` valida o token do Firebase, criptografa e hasheia o número de telefone.
4.  Cria ou atualiza um `UserProfile` (`whatsapp_bot/models.py`) associando o UID do Firebase ao número de telefone (criptografado e hasheado) usando funções utilitárias (`whatsapp_bot/utils.py`).

## Estrutura da Documentação Detalhada

Para detalhes sobre componentes específicos, consulte os seguintes arquivos:

- [`scam_detector_admin.md`](scam_detector_admin.md): Configuração da interface de administração Django para `scam_detector`.
- [`scam_detector_twilio_service.md`](scam_detector_twilio_service.md): Detalhes sobre o serviço de envio de mensagens via API do Twilio.
- [`scam_detector_whatsapp_service.md`](scam_detector_whatsapp_service.md): Detalhes sobre o serviço de envio de mensagens via API do WhatsApp (Meta) - **Nota:** Atualmente não utilizado no fluxo principal de resposta pelo MessageProcessor.
- [`scam_detector_openai_service.md`](scam_detector_openai_service.md): Detalhes sobre a interação com a API da OpenAI para análise de links e mensagens.
- [`scam_detector_message_processor.md`](scam_detector_message_processor.md): Detalhes sobre o processamento geral de mensagens recebidas, extração de links e orquestração dos serviços.
- [`scam_detector_models.md`](scam_detector_models.md): Descrição dos modelos de banco de dados do scam_detector (`AppSetting`, `PromptTemplate`).
- [`scam_detector_urls.md`](scam_detector_urls.md): Padrões de URL específicos da aplicação `scam_detector` (incluídos em `whatsapp_bot/urls.py`).
- [`whatsapp_bot_urls.md`](whatsapp_bot_urls.md): Padrões de URL principais do projeto, incluindo o webhook do Twilio e o endpoint de verificação de telefone.
- [`whatsapp_bot_views.md`](whatsapp_bot_views.md): Detalhes sobre as views do `whatsapp_bot`, incluindo o webhook do Twilio e a view de verificação de telefone.
- [`whatsapp_bot_models.md`](whatsapp_bot_models.md): Descrição do modelo de banco de dados `UserProfile`.
- [`whatsapp_bot_utils.md`](whatsapp_bot_utils.md): Descrição das funções utilitárias para manipulação segura de números de telefone, formatação e geração de códigos.
- [`whatsapp_bot_services.md`](whatsapp_bot_services.md): Detalhes sobre as classes de serviço (`FirebaseService`, `UserProfileService`, `PlanService`).

## Como configurar e executar

Esta seção descreverá os passos necessários para configurar e executar o projeto localmente e em um ambiente de produção. Incluirá:

*   Pré-requisitos (Python, Django, dependências)
*   Instalação das dependências (`pip install -r requirements.txt`)
*   Configuração das variáveis de ambiente necessárias (Twilio, OpenAI, Firebase, Fernet Key)
*   Configuração do banco de dados e execução das migrações
*   Configuração e apontamento dos webhooks (Twilio)
*   Instruções para iniciar o servidor de desenvolvimento
*   Considerações para execução em produção (WSGI, Gunicorn/uWSGI, Nginx/Apache, SSL)

## Como contribuir

Esta seção detalhará o processo para contribuir com o projeto. Incluirá:

*   Como reportar bugs ou sugerir novas funcionalidades
*   Processo de fork do repositório e criação de branches
*   Diretrizes de codificação e estilo
*   Como submeter Pull Requests
*   Processo de revisão de código
*   Configuração do ambiente de desenvolvimento para contribuição 