#!/usr/bin/env python
"""Django's command-line utility for administrative tasks."""
import os
import sys
import requests
from django.conf import settings
import logging
# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


def main():
    """Run administrative tasks."""
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'whatsapp_bot.settings')
    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError(
            "Couldn't import Django. Are you sure it's installed and "
            "available on your PYTHONPATH environment variable? Did you "
            "forget to activate a virtual environment?"
        ) from exc
    execute_from_command_line(sys.argv)


if __name__ == '__main__':
    main()

def set_webhook():
    """Set the webhook for the Telegram bot."""
    url = f"https://api.telegram.org/bot{settings.TELEGRAM_BOT_TOKEN}/setWebhook"
    data = {
        "url": settings.TELEGRAM_WEBHOOK_URL,
        "allowed_updates": ["message", "edited_message", "channel_post"]
    }

    try:
        response = requests.post(url, json=data)
        response.raise_for_status()
        logger.info("Webhook set successfully.")
    except requests.exceptions.RequestException as e:
        logger.error(f"Failed to set webhook: {e}")

