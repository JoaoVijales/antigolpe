# Documentação de scam_detector/services/message_processor.py

Este arquivo contém a classe `MessageProcessor`, responsável por processar as mensagens recebidas pelo bot de WhatsApp, extrair informações relevantes (como links) e utilizar o serviço de detecção de golpes para analisar o conteúdo.

Esta classe é o ponto central do processamento de mensagens recebidas via webhook do Twilio, sendo utilizada pela view `twilio_webhook` em `whatsapp_bot/views.py`.

## Classe `MessageProcessor`

```python
class MessageProcessor:
    def __init__(self):
        # ...

    def process_inbound_message(self, from_number: str, message_body: str, user_profile: UserProfile):
        # ...

    def process_whatsapp_message(self, message_data: dict, from_number: str):
        # ... (atualmente chama process_inbound_message)

    def _extract_link(self, text: str) -> str | None:
        # ...

    def _send_whatsapp_message(self, to_number, body):
        # ... (utiliza TwilioService)
```

**Descrição:**

A classe `MessageProcessor` orquestra o fluxo de processamento de uma mensagem recebida. Ela inicializa os serviços [`OpenAIService`](scam_detector_openai_service.md) e [`TwilioService`](scam_detector_twilio_service.md) (nota: embora [`WhatsappService`](scam_detector_whatsapp_service.md) também exista, o fluxo atual usa `TwilioService` para enviar respostas) e contém métodos para processar, analisar e responder às mensagens.

### Método `__init__`

```python
def __init__(self):
    self.openai_service = OpenAIService()
    self.twilio_service = TwilioService()
```

**Descrição:**

O construtor da classe inicializa instâncias de `OpenAIService` e `TwilioService`. Estas instâncias são usadas pelos outros métodos da classe para interagir com a API da OpenAI (para análise) e a API do Twilio (para enviar respostas).

### Método `process_inbound_message`

```python
def process_inbound_message(self, from_number: str, message_body: str, user_profile: UserProfile):
    # ... implementação ...
```

**Descrição:**

Este é o método principal chamado para processar uma mensagem recebida, tipicamente vinda do webhook do Twilio. Ele recebe o número do remetente, o corpo da mensagem e agora também o objeto `UserProfile` associado ao remetente.

**Funcionalidade:**

1.  Chama o método interno `_extract_link` para procurar por um link no texto da mensagem (`message_body`).
2.  Se um link for encontrado, ele chama `self.openai_service.analyze_link()` para obter uma análise do link. Se a análise for bem-sucedida (ou seja, não retornar uma exceção), ele chama `UserProfileService.update_user_searchs(user_profile)` para registrar a busca no sistema de limite de buscas do usuário.
3.  Se nenhum link for encontrado, uma mensagem padrão solicitando um link é criada.
4.  **Formatação do Número:** Tenta formatar o número do remetente (`from_number`) para o formato E.164, com lógica específica para adicionar o '9' em números brasileiros, caso necessário, usando a função `format_phone_number` de `whatsapp_bot.utils.py`.
5.  Utiliza o método `_send_message` para enviar a mensagem de resposta de volta para o remetente formatado.
6.  Inclui tratamento de exceções para a análise da OpenAI.

**Parâmetros:**

- `from_number` (str): O número de telefone do remetente da mensagem, conforme recebido pelo webhook.
- `message_body` (str): O corpo do texto da mensagem recebida.
- `user_profile` ([`UserProfile`](whatsapp_bot_models.md)): O objeto UserProfile associado ao remetente, obtido na view do webhook.

### Método `process_send_code_assert`

```python
def process_send_code_assert(self, from_number: str, code: str):
    # ... implementação ...
```

**Descrição:**

Este método é responsável por formatar e enviar um código de verificação para o usuário. É utilizado no fluxo de verificação de número de telefone.

**Funcionalidade:**

1.  Formata o número do remetente (`from_number`) para o formato E.164 usando `format_phone_number`.
2.  Utiliza o método `_send_message` para enviar o código de verificação (`code`) como corpo da mensagem para o número formatado.

**Parâmetros:**

- `from_number` (str): O número de telefone do destinatário do código de verificação.
- `code` (str): O código de verificação a ser enviado.

### Método `process_whatsapp_message`

```python
def process_whatsapp_message(self, message_data: dict, from_number: str):
    # ... implementação ...
```

**Descrição:**

Este método parece ser um ponto de entrada alternativo ou remanescente para processar mensagens. Atualmente, ele extrai o corpo da mensagem de texto e chama `process_inbound_message` com o número do remetente e o corpo da mensagem extraído, mas **sem passar o `user_profile`**. **(Nota: A assinatura atual do `process_inbound_message` requer o `user_profile`. Esta função `process_whatsapp_message` pode precisar ser atualizada ou removida se não for utilizada.)**

**Parâmetros:**

- `message_data` (dict): Um dicionário contendo os dados brutos da mensagem.
- `from_number` (str): O número de telefone do remetente.

### Método `_extract_link`

```python
def _extract_link(self, text: str) -> str | None:
    # ... implementação ...
```

**Descrição:**

Este método auxiliar privado (`_`) é responsável por extrair o primeiro link (URL) presente no texto da mensagem usando uma expressão regular.

**Parâmetros:**

- `text` (str): O texto da mensagem a ser analisada.

**Retorno:**

- Uma string contendo o primeiro link encontrado, ou `None` se nenhum link for encontrado no texto.

### Método `_send_message`

```python
def _send_message(self, to_number, body):
    # ... implementação ...
```

**Descrição:**

Este método auxiliar privado é responsável por enviar a mensagem de resposta. Atualmente, ele utiliza o `TwilioService` para realizar o envio, obtendo o número remetente das configurações do Django (`settings.TWILIO_WHATSAPP_FROM_NUMBER`).

**Parâmetros:**

- `to_number` (str): O número de telefone do destinatário (já formatado).
- `body` (str): O corpo do texto da mensagem a ser enviada.

### Método `_send_whatsapp_message`

```python
def _send_whatsapp_message(self, to_number, body):
    # ... implementação ...
```

**Descrição:**

Este método auxiliar privado é responsável por enviar a mensagem de resposta. Atualmente, ele utiliza o `TwilioService` para realizar o envio.

**Parâmetros:**

- `to_number` (str): O número de telefone do destinatário (já formatado).
- `body` (str): O corpo do texto da mensagem a ser enviada. 