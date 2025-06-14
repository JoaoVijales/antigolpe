# Documentação de whatsapp_bot/services.py

Este arquivo contém classes de serviço que encapsulam a lógica de negócio específica para a aplicação `whatsapp_bot`, como interação com Firebase Auth e gerenciamento de perfis de usuário e planos.

## Classes de Serviço

### `FirebaseService`

```python
class FirebaseService():
    def __init__(self, token):
        # ... implementação ...

    def verify_firebase_token(self):
        # ... implementação ...
```

**Descrição:**

Encapsula a lógica para interagir com o Firebase Authentication, principalmente para verificar tokens de ID.

**Métodos:**

- `__init__(self, token)`: Inicializa o serviço com o token Firebase.
- `verify_firebase_token(self)`: Verifica o token Firebase e retorna o UID e email do usuário autenticado. Levanta exceção em caso de token inválido.

### `UserProfileService`

```python
class UserProfileService():
    def __init__(self, uid=None, email=None, plan="Free", phone_hash=None):
        # ... implementação ...

    def save_code_assert(self, code):
        # ... implementação ...

    def create_user_anonymous(self):
        # ... implementação ...

    def create_user_checkout(self):
        # ... implementação ...

    def update_user_plan(self):
        # ... implementação ...

    def update_user_profile_phone(self, code):
        # ... implementação ...

    def get_user_phone_by_uid(self):
        # ... implementação ...

    def get_user_email(self):
        # ... implementação ...

    def verify_user_searchs_limit(self):
        # ... implementação ...

    @staticmethod
    def update_user_searchs(user_profile: UserProfile):
        # ... implementação ...

    def get_user_profile_by_uid(self):
        # ... implementação ...

    def get_user_profile_by_phone_hash(self):
        # ... implementação ...

    def verify_user_phone_number(self, code) -> bool:
        # ... implementação ...

    def add_user_error(self, error: str):
        # ... implementação ...
```

**Descrição:**

Gerencia operações relacionadas aos perfis de usuário (`UserProfile`), incluindo criação, atualização (plano, telefone), obtenção de informações, verificação de limites de busca e registro de erros. Interage com os modelos `UserProfile`, `Plan`, `Searchs`, `CodeAssert` e `User_Error`, e utiliza funções de `whatsapp_bot.utils.py` e o `PlanService`.

**Métodos:**

- `__init__(self, uid=None, email=None, plan="Free", phone_hash=None)`: Inicializa o serviço, geralmente com informações do usuário.
- `save_code_assert(self, code)`: Salva um código de verificação (`CodeAssert`) para o usuário associado.
- `create_user_anonymous(self)`: Cria um `UserProfile` para um usuário anônimo (baseado no hash do telefone).
- `create_user_checkout(self)`: Cria um `UserProfile` para um usuário autenticado (baseado no UID/email), possivelmente durante um fluxo de checkout.
- `update_user_plan(self)`: Atualiza o plano de assinatura do usuário.
- `update_user_profile_phone(self, code)`: Atualiza o número de telefone do usuário após verificar um código. **(Nota: O nome deste método no código é `update_user_profile_phone`, mas a view relacionada em `views.py` tem um erro de digitação (`user_upadete_phone_number`).)**
- `get_user_phone_by_uid(self)`: Descriptografa e retorna o número de telefone do usuário pelo UID.
- `get_user_email(self)`: Descriptografa e retorna o email do usuário pelo UID.
- `verify_user_searchs_limit(self)`: Verifica se o usuário atingiu o limite de buscas para o mês atual.
- `update_user_searchs(user_profile: UserProfile)`: Método estático para incrementar o contador de buscas do usuário para o mês atual.
- `get_user_profile_by_uid(self)`: Busca um `UserProfile` pelo UID do Firebase.
- `get_user_profile_by_phone_hash(self)`: Busca um `UserProfile` pelo hash do número de telefone.
- `verify_user_phone_number(self, code) -> bool`: Verifica se o código de verificação fornecido é válido para o usuário associado.
- `add_user_error(self, error: str)`: Cria um registro de erro (`User_Error`) associado ao usuário.

### `PlanService`

```python
class PlanService():
    def __init__(self):
        # ... implementação ...

    def get_plan(self, name):
        # ... implementação ...
```

**Descrição:**

Gerencia a criação e obtenção dos planos de assinatura (`Plan`).

**Métodos:**

- `__init__(self)`: Inicializa o serviço e garante que os planos padrão ('Free', 'Basic', 'Pro') existam no banco de dados.
- `get_plan(self, name)`: Busca um objeto `Plan` pelo nome. 