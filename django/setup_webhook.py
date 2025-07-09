import os
import django
import requests
import logging

# Setup Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'whatsapp_bot.settings')
django.setup()

from django.conf import settings

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def set_webhook():
    url = f"https://api.telegram.org/bot{settings.TELEGRAM_ACCESS_TOKEN}/setWebhook"
    data = {
        "url": settings.TELEGRAM_WEBHOOK_URL,
        "allowed_updates": ["message", "edited_message", "channel_post", "callback_query"]
    }

    try:
        response = requests.post(url, json=data)
        response.raise_for_status()
        logger.info("Webhook set successfully.")
    except requests.exceptions.RequestException as e:
        logger.error(f"Failed to set webhook: {e}")

if __name__ == "__main__":
    set_webhook()