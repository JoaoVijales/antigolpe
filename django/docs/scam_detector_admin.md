# Documentação de scam_detector/admin.py

Este arquivo configura a interface de administração do Django para os modelos da aplicação `scam_detector`, permitindo o gerenciamento de configurações e templates de prompt através do painel administrativo.

## Registro de Modelos


### `AppSetting`

```python
admin.site.register(AppSetting)
```

**Descrição:**

O modelo [`AppSetting`](scam_detector_models.md) é registrado na interface de administração padrão do Django. Isso permite que administradores visualizem, adicionem, editem e excluam configurações chave-valor diretamente no painel `/admin/`.

As seguintes chaves `AppSetting` precisam ser configuradas pelos administradores:
- `openai_model_name`: Usada para definir o nome do modelo da OpenAI a ser utilizado.
- `openai_system_prompt`: Usada para definir a mensagem do sistema enviada à API da OpenAI.



### `PromptTemplate` (`PromptTemplateAdmin`)

```python
@admin.register(PromptTemplate)
class PromptTemplateAdmin(admin.ModelAdmin):
    list_display = ('name', 'is_active', 'created_at', 'updated_at')
    list_filter = ('is_active',)
    search_fields = ('name', 'template')
    actions = ['mark_as_active']
    # ... métodos save_model e mark_as_active ...
```
**Descrição:**

O modelo `PromptTemplate` é registrado utilizando uma classe `ModelAdmin` personalizada, `PromptTemplateAdmin`. Esta classe customiza a aparência e o comportamento da lista e do formulário de edição no painel administrativo.

**Configurações:**

- `list_display`: Define quais campos (`name`, `is_active`, `created_at`, `updated_at`) serão exibidos na lista de templates de prompt na página de listagem do admin.
- `list_filter`: Adiciona um filtro na barra lateral para filtrar prompts pelo campo `is_active`.
- `search_fields`: Permite pesquisar templates de prompt pelos campos `name` e `template`.
- `actions`: Adiciona uma ação personalizada chamada `mark_as_active` que pode ser aplicada a múltiplos objetos selecionados na lista.



### Método `save_model`

```python
def save_model(self, request, obj, form, change):
    # Desativa todos os outros templates se este estiver sendo salvo como ativo
    if obj.is_active:
        PromptTemplate.objects.exclude(pk=obj.pk).update(is_active=False)
    super().save_model(request, obj, form, change)
```

**Descrição:**

Este método é sobrescrito para adicionar lógica personalizada ao salvar um objeto `PromptTemplate`. Ele garante que, se o objeto sendo salvo for marcado como ativo (`is_active=True`), todos os outros objetos `PromptTemplate` no banco de dados serão automaticamente desativados (`is_active=False`). Isso assegura que apenas um template de prompt esteja ativo por vez, o que é crucial para a lógica do [`OpenAIService`](scam_detector_openai_service.md).



### Método `mark_as_active`

```python
def mark_as_active(self, request, queryset):
    # Desativa todos os templates e ativa apenas os selecionados na queryset
    PromptTemplate.objects.all().update(is_active=False)
    queryset.update(is_active=True)
    self.message_user(request, f"{queryset.count()} templates marcados como ativos.")

mark_as_active.short_description = "Marcar templates selecionados como ativos"
```

**Descrição:**

Esta é uma ação personalizada disponível na interface de administração. Quando selecionada e aplicada a um ou mais objetos `PromptTemplate` na lista, ela primeiro desativa *todos* os templates de prompt existentes e, em seguida, ativa *apenas* os templates que foram selecionados. Assim como o `save_model` customizado, esta ação ajuda a manter a regra de negócio de ter apenas um template de prompt ativo por vez.

- `short_description`: Define o texto que aparece no menu de ações da interface de administração para esta ação. 
