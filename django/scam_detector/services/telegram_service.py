import requests
from django.conf import settings
import logging
import re
logger = logging.getLogger('myapp')

def sanitize_html(text):
    """
    Escapa HTML perigoso, mas preserva as tags suportadas pelo Telegram:
    <b>, <i>, <u>, <s>, <code>, <pre>, <a href="...">
    """
    # Temporariamente substitui as tags válidas por placeholders
    whitelist_tags = ['b', 'strong', 'i', 'em', 'u', 'ins', 's', 'strike', 'del', 'code', 'pre', 'a']
    placeholders = {}
    
    for tag in whitelist_tags:
        # Abrindo tag
        text = re.sub(
            fr'<{tag}(\s+[^>]*)?>',
            lambda m: _store_placeholder(placeholders, m.group(0)),
            text,
            flags=re.IGNORECASE
        )
        # Fechando tag
        text = re.sub(
            fr'</{tag}>',
            lambda m: _store_placeholder(placeholders, m.group(0)),
            text,
            flags=re.IGNORECASE
        )

    # Escapa todo o restante
    escaped = (
        text.replace("&", "&amp;")
            .replace("<", "&lt;")
            .replace(">", "&gt;")
            .replace('"', "&quot;")
    )

    # Restaura os placeholders das tags válidas
    for placeholder, original in placeholders.items():
        escaped = escaped.replace(placeholder, original)

    return escaped

def _store_placeholder(placeholders, original):
    key = f"__PLACEHOLDER_{len(placeholders)}__"
    placeholders[key] = original
    return key

class TelegramService:
    def __init__(self):
        self.access_token = settings.TELEGRAM_ACCESS_TOKEN
        self.api_url = f'https://api.telegram.org/bot{self.access_token}'
        self.send_message_url = f'{self.api_url}/sendMessage'

    def send_message(self, chat_id, text):
        logger.info("TelegramService: send_message")
        logger.info(f"TelegramService message: { text}")
        
        try:
            escaped_text = sanitize_html(text)
            requests.post(self.send_message_url, json={
                'chat_id': chat_id,
                'text': escaped_text,
                "parse_mode": "HTML"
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
            })
        except Exception as e:
            raise Exception(f'Erro ao enviar mensagem para o Telegram: {e}')
    

    def send_hello(self, chat_id):
        menssage = 'Bem vindo ao É Cilada Bot, seu bot para detectar golpes e fraudes na internet.\n\nPara começar, envie o link que deseja verificar.'
        try:
            requests.post(self.send_message_url, json={
                'chat_id': chat_id,
                'text': menssage,
            })
        except Exception as e:
            raise Exception(f'Erro ao enviar mensagem para o Telegram: {e}')
        
    def send_init_process(self, chat_id):
        menssage = 'Estou investingando o link.\n\n aguarde um momento isso não deve demorar.'
        try:
            requests.post(self.send_message_url, json={
                'chat_id': chat_id,
                'text': menssage,
            })
        except Exception as e:
            raise Exception(f'Erro ao enviar mensagem para o Telegram: {e}')
        
        
    def send_login(self, chat_id):
        menssage = 'Por favor para começar a usar envie: /start'
        try:
            requests.post(self.send_message_url, json={
                'chat_id': chat_id,
                'text': menssage,
            })
        except Exception as e:
            raise Exception(f"Erro ao enviar menssagem de explicação de como iniciar")
