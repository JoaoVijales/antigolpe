# Documentação de scam_detector/services/whatsapp_service.py

Este arquivo contém a classe `WhatsappService`, responsável por enviar mensagens para usuários do WhatsApp utilizando a API do Facebook (Meta).

## Classe `WhatsappService`

```python
class WhatsappService:
    def __init__(self):
        # ...

    def send_message(self, to_number: str, body: str):
        # ...
```

**Descrição:**

A classe `WhatsappService` gerencia a comunicação de saída com a API do WhatsApp Business (Meta). Ela é usada para enviar respostas de texto de volta para os usuários. A classe requer um token de acesso (`WHATSAPP_ACCESS_TOKEN`) e o ID do número de telefone (`WHATSAPP_PHONE_NUMBER_ID`) configurados nas variáveis de ambiente.

**Nota:** Embora esta classe forneça a funcionalidade de envio de mensagens via API da Meta, a classe [`MessageProcessor`](scam_detector_message_processor.md), que orquestra o processamento principal, atualmente utiliza o [`TwilioService`](scam_detector_twilio_service.md) para enviar mensagens de resposta. Este serviço pode estar implementado para um fluxo alternativo ou futuro. **(Sugestão: Decidir se este código será utilizado no futuro (e integrá-lo ao fluxo principal, talvez tornando o serviço de envio configurável) ou removê-lo é importante para a clareza e manutenção do código em produção.)**

### Método `__init__`

```python
def __init__(self):
    self.access_token = os.environ.get('WHATSAPP_ACCESS_TOKEN')
    self.phone_number_id = os.environ.get('WHATSAPP_PHONE_NUMBER_ID')
    # ... verificação e URL ...
```

**Descrição:**

O construtor da classe obtém o token de acesso e o ID do número de telefone das variáveis de ambiente (`WHATSAPP_ACCESS_TOKEN` e `WHATSAPP_PHONE_NUMBER_ID`). Se alguma dessas variáveis não estiver configurada, uma exceção `ValueError` é levantada. O construtor também constrói a URL base para a API de mensagens do WhatsApp usando o ID do número de telefone.

### Método `send_message`

```python
def send_message(self, to_number: str, body: str):
    # ... implementação ...
```

**Descrição:**

Este método envia uma mensagem de texto para um número de telefone específico do WhatsApp utilizando a API da Meta.

**Funcionalidade:**

1.  Configura os cabeçalhos da requisição HTTP, incluindo o token de acesso na autorização (`Bearer Token`) e o tipo de conteúdo como `application/json`.
2.  Prepara o payload da requisição no formato JSON esperado pela API do WhatsApp, especificando o produto de mensagem (`whatsapp`), o número de destino (`to`), o tipo de mensagem (`text`) e o corpo da mensagem (`body`).
3.  Envia uma requisição POST para a URL da API de mensagens do WhatsApp.
4.  Verifica o status da resposta HTTP. Se houver um erro (status 4xx ou 5xx), uma exceção é levantada.
5.  Imprime mensagens de sucesso ou erro no console, incluindo a resposta da API em caso de sucesso.

**Parâmetros:**

- `to_number` (str): O número de telefone do destinatário no formato internacional (ex: `55119xxxxyyyy`).
- `body` (str): O texto da mensagem a ser enviada.

**Retorno:**

- Não retorna explicitamente um valor em caso de sucesso, apenas imprime a resposta da API. Retorna `None` implicitamente em caso de exceção. (Nota: O código atual não tem um `return` explícito em caso de sucesso ou erro). 