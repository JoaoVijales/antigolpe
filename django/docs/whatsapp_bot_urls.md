# Documentação de whatsapp_bot/urls.py

Este arquivo define os padrões de URL (rotas) para a aplicação `whatsapp_bot`, que serve como ponto de entrada principal para o projeto.

## `urlpatterns`

```python
urlpatterns = [
    path('admin/', admin.site.urls),
    path('webhook/', views.twilio_webhook, name='twilio_webhook'),
    path('auth/login/', views.user_login, name='user_login'),
    path('auth/register/', views.user_register, name='user_register'),
    path('auth/update-plan/', views.user_update_plan, name='user_update_plan'),
    path('auth/update-phone/', views.user_upadete_phone_number, name='user_update_phone'),
    path('auth/verify-phone/', views.verify_user_phone_number, name='verify_phone'),
    path('stripe/webhook/', views.stripe_webhook, name='stripe_webhook'),
]
```

**Descrição:**

A lista `urlpatterns` mapeia URLs para as views correspondentes no projeto. Os padrões definidos aqui são:

- `path('admin/', admin.site.urls)`: Inclui as URLs de administração padrão do Django sob o caminho `/admin/`.
- `path('webhook/', views.twilio_webhook, name='twilio_webhook')`: Mapeia o caminho `/webhook/` para a view `twilio_webhook` em `whatsapp_bot/views.py`. Esta URL deve ser configurada como o webhook principal no painel do Twilio para receber mensagens de entrada via WhatsApp.
- `path('auth/login/', views.user_login, name='user_login')`: Endpoint para login de usuários.
- `path('auth/register/', views.user_register, name='user_register')`: Endpoint para registro de novos usuários.
- `path('auth/update-plan/', views.user_update_plan, name='user_update_plan')`: Endpoint para atualizar o plano de assinatura do usuário.
- `path('auth/update-phone/', views.user_upadete_phone_number, name='user_update_phone')`: Endpoint para atualizar o número de telefone do usuário. (Nota: O nome da view no código (`user_upadete_phone_number`) tem um erro de digitação que foi mantido na URL, mas a documentação da view em `whatsapp_bot_views.md` usará o nome correto.)
- `path('auth/verify-phone/', views.verify_user_phone_number, name='verify_phone')`: Endpoint para iniciar o processo de verificação de número de telefone.
- `path('stripe/webhook/', views.stripe_webhook, name='stripe_webhook')`: Endpoint para o webhook do Stripe.

**Nota:** O arquivo `scam_detector/urls.py` também existe e define um `urlpatterns` que é incluído sob o prefixo `/whatsapp/` (resultando na URL `/whatsapp/webhook/`). No entanto, o webhook principal do Twilio é `/webhook/` nesta aplicação (`whatsapp_bot`). A URL `/whatsapp/webhook/` definida em `scam_detector/urls.py` pode ser remanescente ou para um fluxo alternativo não utilizado atualmente. Consulte [`docs/scam_detector_urls.md`](docs/scam_detector_urls.md) para mais detalhes sobre este ponto. 