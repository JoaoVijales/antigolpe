# Documentação de scam_detector/models.py

Este arquivo define os modelos de dados (estruturas de banco de dados) utilizados pela aplicação `scam_detector`.

## Modelos

### `AppSetting`

```python
class AppSetting(models.Model):
    key = models.CharField(max_length=100, unique=True)
    value = models.TextField()
    # ... (métodos e Meta)
```

**Descrição:**

O modelo `AppSetting` é usado para armazenar configurações globais ou específicas da aplicação em um formato chave-valor no banco de dados. Isso permite gerenciar configurações sem a necessidade de alterar o código ou os arquivos de configuração estáticos.

**Utilizado por:**

- [`scam_detector_admin.md`](scam_detector_admin.md): Registrado na interface de administração para gerenciamento.
- [`scam_detector_openai_service.md`](scam_detector_openai_service.md): Usado para buscar configurações como o nome do modelo da OpenAI.

**Exemplo de Uso:**

Um registro de `AppSetting` pode ter `key='openai_model_name'` e `value='gpt-4'`. Essas configurações podem ser acessadas dinamicamente pelo código.

**Campos:**

- `key`: Uma string curta que funciona como o identificador único para a configuração (máximo 100 caracteres).
- `value`: Um campo de texto para armazenar o valor associado à chave. Pode conter strings longas ou dados serializados (como JSON).

### `PromptTemplate`

```python
class PromptTemplate(models.Model):
    name = models.CharField(max_length=255, unique=True, help_text="Nome interno para identificar o prompt.")
    template = models.TextField(help_text="O texto do prompt. Use {link} onde o link deve ser inserido.")
    is_active = models.BooleanField(default=False, help_text="Marque este prompt como o atualmente ativo para análise.")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    # ... (métodos e Meta)
```

**Descrição:**

O modelo `PromptTemplate` armazena diferentes templates de texto que provavelmente são usados para formatar prompts enviados a um modelo de linguagem ou serviço de análise para detectar golpes. Permite gerenciar e alternar entre diferentes versões de prompts.

**Utilizado por:**

- [`scam_detector_admin.md`](scam_detector_admin.md): Registrado na interface de administração para gerenciamento.
- [`scam_detector_openai_service.md`](scam_detector_openai_service.md): Usado para obter o template de prompt ativo para a análise.

**Campos:**

- `name`: Um nome único para identificar o template do prompt.
- `template`: O texto real do template do prompt. Inclui um placeholder `{link}` onde um link suspeito pode ser inserido antes de enviar para análise.
- `is_active`: Um booleano que indica se este template é o atualmente ativo para uso na detecção de golpes.
- `created_at`: Timestamp de quando o template foi criado (definido automaticamente na criação).
- `updated_at`: Timestamp da última vez que o template foi atualizado (atualizado automaticamente em cada salvamento). 