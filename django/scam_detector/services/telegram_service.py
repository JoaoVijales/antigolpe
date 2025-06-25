import requests
from django.conf import settings
import logging
import re
logger = logging.getLogger('myapp')

def escape_markdown_v2(text):
    # caracteres especiais em MarkdownV2 que precisam de escape
    escape_chars = r'_*[]()~`>#+-=|{}.!'
    return re.sub(f'([{re.escape(escape_chars)}])', r'\\\1', text)

class TelegramService:
    def __init__(self):
        self.access_token = settings.TELEGRAM_ACCESS_TOKEN
        self.api_url = f'https://api.telegram.org/bot{self.access_token}'
        self.send_message_url = f'{self.api_url}/sendMessage'

    def send_message(self, chat_id, text):
        logger.info("TelegramService: send_message")
        logger.info(f"TelegramService message: { text}")
        
        try:
            escaped_text = escape_markdown_v2(text)
            requests.post(self.send_message_url, json={
                'chat_id': chat_id,
                'text': escaped_text,
                "parse_mode": "MarkdownV2"
            })
        except Exception as e:
            logger.info(f"TelegramService Error: {e}")
            raise Exception(f'Erro ao enviar mensagem para o Telegram: {e}')

    def send_message_limit(self, chat_id):
        menssage = 'Você atingiu seu limite mensal de pesquisas, considere fazer um upgrade para continuar usando o bot.'
        upgrade_link = 'https://eciladabot.com.br/'
        text = f'{menssage}\n\nPara fazer saber mais, acesse: {upgrade_link}'
        try:
            requests.post(self.send_message_url, json={
                'chat_id': chat_id,
                'text': text,
                "parse_mode": "MarkdownV2"
            })
        except Exception as e:
            raise Exception(f'Erro ao enviar mensagem para o Telegram: {e}')
    

    def send_hello(self, chat_id):
        menssage = 'Bem vindo ao É Cilada Bot, seu bot para detectar golpes e fraudes na internet.\n\nPara começar, envie o link que deseja verificar.'
        try:
            requests.post(self.send_message_url, json={
                'chat_id': chat_id,
                'text': menssage,
                "parse_mode": "MarkdownV2"
            })
        except Exception as e:
            raise Exception(f'Erro ao enviar mensagem para o Telegram: {e}')
        
    def send_login(self, chat_id):
        menssage = 'Por favor para começar a usar envie: /start'
        try:
            requests.post(self.send_message_url, json={
                'chat_id': chat_id,
                'text': menssage,
                "parse_mode": "MarkdownV2"
            })
        except Exception as e:
            raise Exception(f"Erro ao enviar menssagem de explicação de como iniciar")
