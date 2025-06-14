# Documentação de scam_detector/services/openai_service.py

Este arquivo contém a classe `OpenAIService`, responsável por interagir com a API da OpenAI para analisar links e mensagens, determinando se são potenciais golpes ou atividades maliciosas.

Utilizado principalmente pela classe [`MessageProcessor`](scam_detector_message_processor.md).

## Classe `OpenAIService`

```python
class OpenAIService:
    def __init__(self, model_name=None, prompt_template=None, system_message=None):
        # ...

    def get_setting(self, key, default=None):
        # ...

    def analyze_link(self, link: str) -> str:
        # ...

    def analyze_message(self, message: str) -> str:
        # ...
```

**Descrição:**

A classe `OpenAIService` encapsula a lógica para se comunicar com a API da OpenAI. Ela é responsável por configurar o cliente OpenAI e gerenciar as interações para análise de links e mensagens.

As configurações como o nome do modelo, template de prompt e mensagem do sistema podem ser passadas durante a inicialização ou obtidas dinamicamente do banco de dados utilizando os modelos [`AppSetting`](scam_detector_models.md) e [`PromptTemplate`](scam_detector_models.md).

### Método `__init__`

```python
def __init__(self, model_name=None, prompt_template=None, system_message=None):
    # ... implementação ...
```

**Descrição:**

O construtor da classe inicializa o cliente da API da OpenAI, obtendo a chave da API de variáveis de ambiente (`OPENAI_API_KEY`) ou das configurações do Django (`settings.OPENAI_API_KEY`). Se a chave não for encontrada, uma exceção é levantada.

Ele também define o `model_name`, `prompt_template` e `system_message`. Os valores podem ser fornecidos como argumentos na inicialização. Se não forem fornecidos (`None`), o construtor tenta buscar o `model_name` e o `system_message` do banco de dados (`AppSetting` com chaves 'openai_model_name' e 'openai_system_prompt') com valores padrão como fallback. O `prompt_template`, se não fornecido, é buscado no método `analyze_link` (o template ativo em `PromptTemplate` ou um padrão).

### Método `get_setting`

```python
def get_setting(self, key, default=None):
    # ... implementação ...
```

**Descrição:**

Este método auxiliar busca uma configuração no banco de dados utilizando o modelo `AppSetting` com base em uma chave fornecida. Se a configuração com a chave especificada for encontrada, seu valor é retornado. Caso contrário, retorna um valor padrão opcionalmente fornecido.

**Parâmetros:**

- `key` (str): A chave da configuração a ser buscada no modelo `AppSetting`.
- `default` (any, opcional): O valor a ser retornado se a chave não for encontrada no banco de dados. O padrão é `None`.

**Retorno:**

- O valor da configuração encontrada ou o valor padrão se não encontrada.

### Método `analyze_link`

```python
def analyze_link(self, link: str) -> str:
    # ... implementação ...
```

**Descrição:**

Este método é responsável por orquestrar a análise de um link usando a API da OpenAI. Ele busca o template de prompt (usando o da instância ou buscando o ativo no modelo `PromptTemplate`), obtém a mensagem do sistema (da instância ou das configurações), formata o prompt com o link fornecido e envia a requisição para a API de `chat.completions` da OpenAI.

**Funcionalidade:**

1.  Determina o template de prompt a ser usado: prioriza o `prompt_template` da instância. Se não definido, busca o template ativo (`is_active=True`) no modelo `PromptTemplate`. Se nenhum ativo for encontrado, usa um prompt padrão.
2.  Utiliza a mensagem do sistema (`system_message`) definida na instância (obtida no `__init__`).
3.  Formata o template do prompt substituindo o placeholder `{link}` pelo link real a ser analisado.
4.  Cria a lista de mensagens para a requisição da API da OpenAI, incluindo a mensagem do sistema e a mensagem do usuário (o prompt formatado).
5.  **Inclui Ferramenta:** Adiciona a ferramenta `web_search_preview` na requisição da API (Nota: a funcionalidade desta ferramenta depende da configuração da API da OpenAI).
6.  Chama o endpoint `self.client.chat.completions.create` da API da OpenAI com o modelo, as mensagens e as ferramentas preparados.
7.  Extrai o conteúdo da resposta da OpenAI.
8.  Lida com possíveis erros durante a chamada da API, retornando uma mensagem de erro amigável.

**Parâmetros:**

- `link` (str): O link (URL) a ser analisado pela API da OpenAI.

**Retorno:**

- Uma string contendo a análise do link retornada pela API da OpenAI, ou uma mensagem de erro se a análise falhar.

### Método `analyze_message`

```python
def analyze_message(self, message: str) -> str:
    # ... implementação ...
```

**Descrição:**

Este método é responsável por analisar uma mensagem de texto pura usando a API da OpenAI. Ele utiliza o modelo e a mensagem do sistema configurados na instância e envia a mensagem do usuário para a API de `chat.completions`.

**Parâmetros:**

- `message` (str): O texto da mensagem a ser analisada.

**Retorno:**

- Uma string contendo a análise da mensagem retornada pela API da OpenAI, ou uma mensagem de erro se a análise falhar. 