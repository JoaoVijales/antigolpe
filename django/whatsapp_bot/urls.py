"""
URL configuration for whatsapp_bot project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path

from . import views

#def trigger_error(request):
#    division_by_zero = 1 / 0

urlpatterns = [
    path('admin/', admin.site.urls),

    path('auth/csrf/', views.send_csrf_token, name='send_csrf_token'),
    path('auth/logout/', views.user_logout, name='user_logout'),
    path('auth/login/', views.user_login, name='user_login'),
    path('auth/login/google/', views.user_login_google, name='user_login_google'),
    path('auth/login/fast/', views.fast_login, name='fast_login'),
    path('auth/register/', views.user_register, name='user_register'),
    path('auth/phone/', views.user_update_phone_number, name='user_update_phone_number'),

    path('checkout/', views.create_checkout_session, name='create_checkout_session'),

    path('user/name/update/', views.user_update_user_name, name="user_update_user_name"), 
    
    path('telegram/update/', views.user_update_telegram, name='user_update_telegram'),
    path('telegram/webhook/', views.telegram_webhook, name='telegram_webhook'),

    path('whatsapp/webhook/', views.whatsapp_webhook, name='whatsapp_webhook'),
    
    path('stripe/webhook/', views.stripe_webhook, name='stripe_webhook'),

    path('health/', views.health_check, name='health_check'),

    #path('sentry-debug/', trigger_error),
    
    #path('twilio/webhook/', views.twilio_webhook, name='twilio_webhook'),
    #path('twilio/phone/update', views.user_update_phone_number, name='user_update_phone'),
]