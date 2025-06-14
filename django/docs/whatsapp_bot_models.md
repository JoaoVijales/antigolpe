# Documentação de whatsapp_bot/models.py

Este arquivo define os modelos de dados utilizados pela aplicação `whatsapp_bot`.

## Modelos

### `Plan`

```python
class Plan(models.Model):
    name = models.CharField(max_length=100)
    search_limit = models.IntegerField()
    temp_field = models.BooleanField(default=False) # Campo temporário para forçar migração
    # ... (métodos)
```

**Descrição:**

O modelo `Plan` armazena informações sobre os diferentes planos de assinatura disponíveis, incluindo o limite de buscas permitido para cada plano.

**Campos:**

- `name`: Nome do plano.
- `search_limit`: Número máximo de buscas permitidas por mês para este plano.
- `temp_field`: Campo temporário (provavelmente para controle de migração).

### `UserProfile`

```python
class UserProfile(models.Model):
    firebase_uid = models.CharField(max_length=128, unique=True)
    email_encrypted = models.BinaryField(null=True, blank=True)
    type_user = models.CharField(
        max_length=10, 
        choices=[('admin', 'Admin'), ('user', 'User'), ('guest', 'Guest')],
        blank=False,
        null=False
        )
    phone_encrypted = models.BinaryField(null=True, blank=True)
    encrypted_phone_number = models.BinaryField(null=True, blank=True) # Campo mantido para compatibilidade/referência, phone_encrypted é o principal
    phone_number_hash = models.CharField(max_length=64, unique=True, db_index=True)
    plan =  models.ForeignKey(Plan, null=False, blank=False, on_delete=models.PROTECT)
    # ... (métodos)
```

**Descrição:**

O modelo `UserProfile` armazena informações de perfil para usuários que interagem com o bot, vinculando-os a um UID do Firebase e agora a um plano de assinatura. Ele é utilizado para verificar se uma mensagem recebida é de um usuário cadastrado, armazenar o número de telefone de forma segura (criptografado e hasheado), o email criptografado e o tipo de usuário.

**Utilizado por:**

- Views de autenticação e gerenciamento de usuário (`whatsapp_bot/views.py`).
- [`twilio_webhook` view](whatsapp_bot_views.md) (para validação e agora para controle de limite de buscas).
- [`whatsapp_bot_utils.md`](whatsapp_bot_utils.md): As funções de criptografia e hash são relevantes.
- Modelos `Searchs`, `CodeAssert`, `User_Error` (relacionamento Foreign Key).

**Campos:**

- `firebase_uid`: UID do Firebase.
- `email_encrypted`: Email do usuário criptografado.
- `type_user`: Tipo de usuário (Admin, User, Guest).
- `phone_encrypted`: Número de telefone criptografado (campo principal para armazenamento seguro do telefone).
- `encrypted_phone_number`: Campo legado/redundante para número de telefone criptografado. `phone_encrypted` deve ser o campo de referência.
- `phone_number_hash`: Hash SHA-256 do número de telefone normalizado (para busca rápida e segura).
- `plan`: Chave estrangeira para o modelo `Plan`, indicando o plano de assinatura do usuário.

### `Searchs`

```python
class Searchs(models.Model):
    user = models.ForeignKey(UserProfile, on_delete=models.CASCADE)
    limit = models.IntegerField()
    month = models.IntegerField()
    searchs = models.IntegerField()
    # ... (métodos)
```

**Descrição:**

O modelo `Searchs` rastreia o número de buscas realizadas por cada usuário em um determinado mês, provavelmente para fazer cumprir os limites de busca definidos pelo plano.

**Campos:**

- `user`: Chave estrangeira para o `UserProfile` do usuário que realizou as buscas.
- `limit`: Limite de buscas para o mês (redundante com o plano, pode ser um snapshot ou cache).
- `month`: Mês ao qual este registro de busca se refere.
- `searchs`: Número de buscas realizadas pelo usuário no mês.

### `CodeAssert`

```python
class CodeAssert(models.Model):
    code = models.CharField(max_length=6)
    user = models.ForeignKey(UserProfile, on_delete=models.CASCADE)
    created_at_day = models.IntegerField()
    created_at_month = models.IntegerField()
    status = models.BooleanField(default=False)
    # ... (métodos)
```

**Descrição:**

O modelo `CodeAssert` armazena códigos de verificação temporários enviados aos usuários, provavelmente como parte de um fluxo de verificação de telefone ou autenticação.

**Campos:**

- `code`: O código de verificação gerado.
- `user`: Chave estrangeira para o `UserProfile` associado ao código.
- `created_at_day`: Dia da criação do código.
- `created_at_month`: Mês da criação do código.
- `status`: Indica se o código foi utilizado/validado (`True`) ou não (`False`).

### `User_Error`

```python
class User_Error(models.Model):
    user = models.ForeignKey(UserProfile, on_delete=models.CASCADE)
    error = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    # ... (métodos)
```

**Descrição:**

O modelo `User_Error` registra erros específicos que ocorrem para um determinado usuário, útil para depuração e monitoramento de problemas.

**Campos:**

- `user`: Chave estrangeira para o `UserProfile` associado ao erro.
- `error`: Detalhes do erro (texto).
- `created_at`: Timestamp de quando o erro ocorreu. 