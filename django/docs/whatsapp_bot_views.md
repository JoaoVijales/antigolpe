# Documentação de whatsapp_bot/views.py

Este arquivo contém as views da aplicação `whatsapp_bot`, incluindo os endpoints de webhook do Twilio e Stripe, e as views para autenticação e gerenciamento de usuários.

## Views

### `twilio_webhook`

```python
def twilio_webhook(request):
    # ... (implementação da view)
```

**Descrição:**

Esta função é o endpoint para o webhook do Twilio. Ela é responsável por processar mensagens recebidas via Twilio (WhatsApp).

1.  **Processamento de Mensagens (POST request):** O Twilio envia dados da mensagem via requisição POST. A função extrai o ID do remetente (`WaId`) e o corpo da mensagem (`Body`).

2.  **Validação e Carregamento do Usuário:** A view agora busca pelo `UserProfile` associado ao remetente usando o hash do número de telefone. **(Nota: O código (`whatsapp_bot/views.py`) indica que o `user_profile` é passado diretamente para o `MessageProcessor`.)** Se o usuário não for encontrado, a mensagem é ignorada.

3.  **Processamento da Mensagem:** Se o usuário for encontrado, a view instancia a classe [`MessageProcessor`](scam_detector_message_processor.md) e chama o método `process_inbound_message`, passando o número do remetente, o corpo da mensagem e agora também o objeto `UserProfile` encontrado.

**Detalhes:**

- Utiliza o decorador `@csrf_exempt`.
- Retorna uma resposta HTTP 200 vazia.
- Inclui tratamento básico de erros.

### `user_register`

```python
def user_register(request):
    # ... (implementação da view)
```

**Descrição:**

Endpoint para registro de novos usuários. Recebe um token Firebase via POST, verifica o token, checa se o usuário já existe e, se não, cria um novo `UserProfile` (incluindo a criação de um checkout de usuário, possivelmente relacionado ao Stripe ou planos).

### `user_login_google`

```python
def user_login_google(request):
    # ... (implementação da view)
```

**Descrição:**

Endpoint para login de usuários via Google/Firebase Auth. Semelhante ao `user_register`, verifica o token Firebase e busca o usuário existente. Se não encontrar, parece criar um novo `UserProfile` (com criação de checkout).

### `user_login`

```python
def user_login(request):
    # ... (implementação da view)
```

**Descrição:**

Endpoint genérico para login de usuários usando token Firebase. Verifica o token, busca o `UserProfile`. Se encontrado, retorna informações do usuário (UID, plano, email, telefone se disponível). Se não encontrado, retorna erro 404.

### `user_update_plan`

```python
def user_update_plan(request):
    # ... (implementação da view)
```

**Descrição:**

Endpoint para atualizar o plano de assinatura de um usuário. Recebe token Firebase e o nome do novo plano via POST. Verifica o token, busca o usuário e atualiza o campo `plan` do `UserProfile`.

### `user_upadete_phone_number`

```python
def user_upadete_phone_number(request):
    # ... (implementação da view)
```

**Descrição:**

Endpoint para atualizar o número de telefone de um usuário. Recebe token Firebase e número de telefone via POST. Verifica o token, busca o usuário, calcula o hash do novo número e atualiza o `UserProfile`. **(Nota: O nome da view no código (`user_upadete_phone_number`) contém um erro de digitação. A documentação usará o nome correto `user_update_phone_number`.)** Inclui lógica para verificar um código de asserção.

### `verify_user_phone_number`

```python
def verify_user_phone_number(request):
    # ... (implementação da view)
```

**Descrição:**

Endpoint para iniciar o processo de verificação do número de telefone. Recebe token Firebase e número de telefone via POST. Verifica o token, busca o usuário, gera um código de verificação (`CodeAssert`), salva no perfil do usuário e envia o código ao usuário via `MessageProcessor`.

### `stripe_webhook`

```python
def stripe_webhook(request):
    # ... (implementação da view)
```

**Descrição:**

Endpoint para o webhook do Stripe. Recebe eventos do Stripe via POST, verifica a assinatura do webhook e processa eventos específicos, como `checkout.session.completed`, para atualizar informações do usuário (`plan`, `uid`) com base nos metadados da sessão do Stripe.

### `webhook_test`

```python
def webhook_test(request):
    # ... (implementação da view)
```

**Descrição:**

Esta função mapeia o caminho `/webhook-test/`. De acordo com a documentação de URLs (`docs/whatsapp_bot_urls.md`), esta view pode ser utilizada para fins de teste. **(Nota: A implementação específica desta view não foi detalhada na documentação fornecida. Se esta view for importante para diagnóstico ou teste em ambientes que não sejam de desenvolvimento local, sua funcionalidade e propósito devem ser melhor documentados, e sua acessibilidade em produção deve ser controlada.)** 