# Documentação de scam_detector/urls.py

Este arquivo define os padrões de URL (rotas) específicos para a aplicação `scam_detector`.

## `urlpatterns`

```python
urlpatterns = [
    path('webhook/', views.whatsapp_webhook, name='whatsapp_webhook'),
]
```

**Descrição:**

A lista `urlpatterns` nesta aplicação define a seguinte rota:

- `path('webhook/', views.whatsapp_webhook, name='whatsapp_webhook')`: Mapeia o caminho `/webhook/` para a view `whatsapp_webhook` que *está definida na aplicação `whatsapp_bot/views.py`*. 

No arquivo principal [`whatsapp_bot/urls.py`](whatsapp_bot_urls.md), este `urlpatterns` é incluído sob o prefixo `/whatsapp/`. Portanto, a URL completa definida por este arquivo é `/whatsapp/webhook/`. 

**Nota Importante:** É crucial entender que *esta URL (`/whatsapp/webhook/`) NÃO é o endpoint principal do webhook configurado no painel do Twilio para receber mensagens de WhatsApp*. O webhook principal utilizado no fluxo documentado neste projeto é `/webhook/`, definido na aplicação `whatsapp_bot` em [`whatsapp_bot/urls.py`](whatsapp_bot_urls.md) e mapeado para `whatsapp_bot.views.twilio_webhook`.

Este arquivo `scam_detector/urls.py` e a URL aqui definida (`/whatsapp/webhook/`) podem representar uma configuração remanescente ou um endpoint para um fluxo alternativo que não é o principal no momento. **(Sugestão: O objetivo deste endpoint deve ser esclarecido na documentação ou, se não for necessário para o funcionamento em produção, pode ser considerado para remoção a fim de simplificar a estrutura de URL e evitar confusão.)**