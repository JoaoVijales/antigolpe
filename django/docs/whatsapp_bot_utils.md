# Documentação de whatsapp_bot/utils.py

Este arquivo contém funções utilitárias usadas pela aplicação `whatsapp_bot`, principalmente para manipulação segura de números de telefone, formatação e geração de códigos.

## Funções

### `get_fernet_key`

```python
def get_fernet_key():
    # ... implementação ...
```

**Descrição:**

Esta função obtém a chave Fernet para criptografia/descriptografia dos números de telefone e outros dados. Ela busca a chave nas configurações do Django (`settings.FERNET_KEY`). Se a chave não estiver configurada, levanta um `ValueError`. A chave deve ser fornecida em formato de bytes.

**Retorno:**

- A chave Fernet em formato de bytes.

### `encrypt_phone_number`

```python
def encrypt_phone_number(phone_number):
    # ... implementação ...
```

**Descrição:**

Esta função criptografa um número de telefone usando a chave Fernet obtida por `get_fernet_key`. É usada para armazenar números de telefone de forma segura no banco de dados.

**Parâmetros:**

- `phone_number` (str): O número de telefone a ser criptografado.

**Retorno:**

- O número de telefone criptografado em formato de bytes binários.

### `decrypt_phone_number`

```python
def decrypt_phone_number(encrypted_data):
    # ... implementação ...
```

**Descrição:**

Esta função descriptografa dados (espera-se que sejam números de telefone criptografados) usando a chave Fernet obtida por `get_fernet_key`. Este método é semelhante a `decrypt_data`, focado especificamente em números de telefone.

**Parâmetros:**

- `encrypted_data` (bytes): Os dados binários criptografados.

**Retorno:**

- O número de telefone original descriptografado como uma string.

### `normalize_phone_number`

```python
def normalize_phone_number(phone_number):
    # ... implementação ...
```

**Descrição:**

Esta função remove todos os caracteres não numéricos de uma string de número de telefone, retornando apenas os dígitos.

**Parâmetros:**

- `phone_number` (str): O número de telefone a ser normalizado.

**Retorno:**

- Uma string contendo apenas os dígitos do número de telefone.

### `hash_phone_number`

```python
def hash_phone_number(phone_number):
    # ... implementação ...
```

**Descrição:**

Esta função calcula o hash SHA-256 de um número de telefone após normalizá-lo usando `normalize_phone_number`. O hash é usado para buscar perfis de usuário rapidamente e de forma segura sem expor o número de telefone completo.

**Parâmetros:**

- `phone_number` (str): O número de telefone a ser hasheado.

**Retorno:**

- Uma string hexadecimal representando o hash SHA-256 do número de telefone normalizado.

### `format_phone_number`

```python
def format_phone_number(from_number):
    # ... implementação ...
```

**Descrição:**

Formata um número de telefone, tentando adicionar o prefixo de país (+55) e o nono dígito para números brasileiros, se necessário.

**Parâmetros:**

- `from_number` (str): O número de telefone a ser formatado.

**Retorno:**

- O número de telefone formatado, possivelmente no formato E.164 ou com prefixo '+'.

### `generate_code_assert`

```python
def generate_code_assert() -> str:
    # ... implementação ...
```

**Descrição:**

Gera um código de verificação aleatório de 6 dígitos.

**Retorno:**

- Uma string contendo o código de 6 dígitos.

### `encrypt_data`

```python
def encrypt_data(data):
    # ... implementação ...
```

**Descrição:**

Criptografa uma string de dados arbitrária usando a chave Fernet. Utiliza `get_fernet_key`.

**Parâmetros:**

- `data` (str): Os dados a serem criptografados.

**Retorno:**

- Os dados criptografados em formato de bytes binários.

### `decrypt_data`

```python
def decrypt_data(encrypted_data):
    # ... implementação ...
```

**Descrição:**

Descriptografa dados binários usando a chave Fernet. Utiliza `get_fernet_key`.

**Parâmetros:**

- `encrypted_data` (bytes): Os dados binários criptografados.

**Retorno:**

- A string original descriptografada. 