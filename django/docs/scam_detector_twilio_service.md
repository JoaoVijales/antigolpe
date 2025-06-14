# Documentação de scam_detector/services/twilio_service.py

Este arquivo contém a classe `TwilioService`, responsável por interagir com a API do Twilio para enviar mensagens de WhatsApp.

Utilizado pela classe [`MessageProcessor`](scam_detector_message_processor.md) para enviar respostas aos usuários.

## Classe `TwilioService`

```python
class TwilioService:
    def __init__(self):
        # ...

    def send_message(self, to_number: str, body: str, from_number: str | None = None):
        # ...
```

**Descrição:**

A classe `TwilioService` encapsula a lógica para se comunicar com a API do Twilio para enviar mensagens de WhatsApp. Ela se inicializa com as credenciais do Twilio obtidas de variáveis de ambiente.

### Método `__init__`

```python
def __init__(self):
    # ... implementação ...
```

**Descrição:**

O construtor da classe inicializa o cliente da API do Twilio. Ele tenta obter as credenciais Account SID (`TWILIO_ACCOUNT_SID`) e Auth Token (`TWILIO_AUTH_TOKEN`) das variáveis de ambiente. O número de telefone do Twilio (`TWILIO_PHONE_NUMBER`) também é obtido das variáveis de ambiente. Se o Account SID ou o Auth Token não forem encontrados, uma exceção `ValueError` é levantada.

### Método `send_message`

```python
def send_message(self, to_number: str, body: str, from_number: str | None = None):
    # ... implementação ...
```

**Descrição:**

Este método é responsável por enviar uma mensagem via API do Twilio.

**Funcionalidade:**

1.  Determina o número de envio (`from_number`). Ele prioriza o `from_number` fornecido como parâmetro. Se não for fornecido, tenta usar o `self.phone_number` configurado na instância. Se nenhum número de envio for determinado, levanta um `ValueError`.
2.  Chama o método `self.client.messages.create` da API do Twilio para enviar a mensagem. **(Nota: A implementação atual no código (`scam_detector/services/twilio_service.py`) usa `from_='+16184238032'` diretamente na chamada `self.client.messages.create`, sobrescrevendo potencialmente o `from_number` determinado na etapa 1. Para garantir que o número configurado na instância ou passado como parâmetro seja usado, esta linha no código deve ser alterada para usar a variável `sender_number` ou `self.phone_number`.)**
3.  Imprime o SID da mensagem enviada com sucesso.
4.  Lida com possíveis exceções durante o envio, imprimindo uma mensagem de erro e retornando `None`.

**Parâmetros:**

- `to_number` (str): O número de telefone do destinatário da mensagem.
- `body` (str): O corpo do texto da mensagem a ser enviada.
- `from_number` (str | None, opcional): O número de telefone do Twilio a ser usado como remetente. Se `None`, tenta usar o número configurado na instância.

**Retorno:**

- O SID da mensagem enviada com sucesso, ou `None` em caso de erro. 