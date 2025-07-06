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

    def send_bilingual_message(self, chat_id, portuguese_text, english_text):
        """
        Envia duas mensagens: uma em português e outra em inglês
        """
        try:
            # Envia mensagem em português
            requests.post(self.send_message_url, json={
                'chat_id': chat_id,
                'text': portuguese_text,
            })
            
            # Envia mensagem em inglês
            requests.post(self.send_message_url, json={
                'chat_id': chat_id,
                'text': english_text,
            })
            
            logger.info(f"TelegramService: Mensagens bilíngues enviadas para chat_id {chat_id}")
            
        except Exception as e:
            logger.error(f"TelegramService Error ao enviar mensagens bilíngues: {e}")
            raise Exception(f'Erro ao enviar mensagens bilíngues para o Telegram: {e}')

    def send_language_selection(self, chat_id):
        """
        Envia mensagem com botões para seleção de idioma
        """
        try:
            text = "🌍 Escolha seu idioma / Choose your language / Elige tu idioma"
            keyboard = {
                'inline_keyboard': [
                    [
                        {'text': '🇧🇷 Português', 'callback_data': 'idioma:pt'},
                        {'text': '🇺🇸 English', 'callback_data': 'idioma:en'}
                    ],
                    [
                        {'text': '🇪🇸 Español', 'callback_data': 'idioma:es'}
                    ]
                ]
            }
            
            response = requests.post(self.send_message_url, json={
                'chat_id': chat_id,
                'text': text,
                'reply_markup': keyboard
            })
            
            logger.info(f"TelegramService: Seleção de idioma enviada para chat_id {chat_id}")
            return response.json()
            
        except Exception as e:
            logger.error(f"TelegramService Error ao enviar seleção de idioma: {e}")
            raise Exception(f'Erro ao enviar seleção de idioma: {e}')

    def answer_callback_query(self, callback_query_id, text=None, show_alert=False):
        """
        Responde a um callback query do botão
        """
        try:
            answer_url = f'{self.api_url}/answerCallbackQuery'
            payload = {
                'callback_query_id': callback_query_id,
                'show_alert': show_alert
            }
            
            if text:
                payload['text'] = text
                
            requests.post(answer_url, json=payload)
            
            logger.info(f"TelegramService: Callback query respondido: {callback_query_id}")
            
        except Exception as e:
            logger.error(f"TelegramService Error ao responder callback query: {e}")
            raise Exception(f'Erro ao responder callback query: {e}')

    def edit_message_text(self, chat_id, message_id, text):
        """
        Edita o texto de uma mensagem existente
        """
        try:
            edit_url = f'{self.api_url}/editMessageText'
            requests.post(edit_url, json={
                'chat_id': chat_id,
                'message_id': message_id,
                'text': text
            })
            
            logger.info(f"TelegramService: Mensagem editada - chat_id: {chat_id}, message_id: {message_id}")
            
        except Exception as e:
            logger.error(f"TelegramService Error ao editar mensagem: {e}")
            raise Exception(f'Erro ao editar mensagem: {e}')
