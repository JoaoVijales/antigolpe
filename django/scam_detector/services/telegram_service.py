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
    """ 
    Classe de serviço para interagir com a API do Telegram.
    Esta classe é responsável por gerenciar interações com o usuário no Telegram. 
    """

    def __init__(self):
        """ 
        Inicializa o serviço do Telegram com o token de acesso.
        O token deve ser configurado nas configurações do Django como TELEGRAM_ACCESS_TOKEN.
        """

        self.access_token = settings.TELEGRAM_ACCESS_TOKEN
        self.api_url = f'https://api.telegram.org/bot{self.access_token}'
        self.send_message_url = f'{self.api_url}/sendMessage'


    def constructor_send_menssage(self, chat_id, text, parse_mode='HTML'):
        """
        Envia uma mensagem para o Telegram com suporte a múltiplos idiomas.
        """
        logger.info("TelegramService: constructor_send_menssage")
        logger.info(f"TelegramService message: { text }")
        
        if parse_mode == 'HTML':
            self.send_message_html(chat_id, text)
        else:
            raise ValueError("Unsupported parse mode. Use 'HTML'.")
        
    
    def strategy_hello(self, chat_id, text, language='pt'):
        """
        Envia uma mensagem de boas-vindas com base no idioma selecionado.
        """
        logger.info("TelegramService: strategy_hello")
        if language == 'pt':
            html_message = (
                '<b>Bem vindo ao É Cilada Bot</b>, seu bot para detectar golpes e fraudes na internet.\n\n'
                'Para começar, envie o link que deseja verificar.'
            )
        elif language == 'en':
            html_message = (
                '<b>Welcome to É Cilada Bot</b>, your bot for detecting scams and frauds on the internet.\n\n'
                'To start, send the link you want to check.'
            )
        try:
            self.constructor_send_menssage(chat_id, html_message, parse_mode='HTML')
            return {
                'status': 'success',
                'message': 'Mensagem de boas-vindas enviada com sucesso.'
            }
        except Exception as e:
            logger.error(f"TelegramService Error: {e}")
            return {
                'status': 'error',
                'message': f'Erro ao enviar mensagem de boas-vindas: {e}'
            }


    def strategy_send_message_limit(self, chat_id, text, language='pt'):
        """
        Envia uma mensagem informando que o usuário atingiu o limite mensal de pesquisas.
        """
        logger.info("TelegramService: strategy_send_message_limit")
        if language == 'pt':
            html_message = (
                '<b>Você atingiu seu limite mensal de pesquisas</b>, considere fazer um upgrade para continuar usando o bot.\n\n'
                'Para saber mais, acesse: <a href="https://eciladabot.com.br/">É cilada Bot</a>'
            )
        elif language == 'en':
            html_message = (
                '<b>You have reached your monthly search limit</b>, consider upgrading to continue using the bot.\n\n'
                'To learn more, visit: <a href="https://eciladabot.com.br/">´É cilada Bot</a>'
            )
        try:
            self.constructor_send_menssage(chat_id, html_message, parse_mode='HTML')
            return {
                'status': 'success',
                'message': 'Mensagem de limite enviada com sucesso.'
            }
        except Exception as e:
            logger.error(f"TelegramService Error: {e}")
            return {
                'status': 'error',
                'message': f'Erro ao enviar mensagem de limite: {e}'
            }
    

    def strategy_send_init_process(self, chat_id, language='pt'):
        """
        Envia uma mensagem informando que o processo de verificação está em andamento.
        """
        logger.info("TelegramService: strategy_send_init_process")
        if language == 'pt':
            html_message = (
                '<b>Estou investigando o link.</b>\n\n'
                'Aguarde um momento, isso não deve demorar.'
            )
        elif language == 'en':
            html_message = (
                '<b>I am investigating the link.</b>\n\n'
                'Please wait a moment, this should not take long.'
            )
        try:
            self.constructor_send_menssage(chat_id, html_message, parse_mode='HTML')
            return {
                'status': 'success',
                'message': 'Mensagem de início de processo enviada com sucesso.'
            }
        except Exception as e:
            logger.error(f"TelegramService Error: {e}")
            return {
                'status': 'error',
                'message': f'Erro ao enviar mensagem de início de processo: {e}'
            }
        

    def strategy_send_select_language(self, chat_id):
        """
        Envia uma mensagem com botões para seleção de idioma
        """
        try:
            text = "🌍 Escolha seu idioma / Choose your language"
            keyboard = {
                'inline_keyboard': [
                    [
                        {'text': '🇧🇷 Português', 'callback_data': 'language:pt'},
                        {'text': '🇺🇸 English', 'callback_data': 'language:en'}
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


    def send_message_html(self, chat_id, text):
        """ Envia uma mensagem formatada em HTML para o Telegram.
        Esta função escapa HTML perigoso, preservando apenas as tags suportadas pelo Telegram.
        As tags suportadas incluem: <b>, <i>, <u>, <s>, <code>, <pre>, <a href="...">.
        """
        logger.info("TelegramService: send_message_html")
        logger.info(f"TelegramService message: { text }")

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
        

    
    def send_error_message(self, chat_id, language='pt'):
        """
        Envia uma mensagem de erro para o usuário.
        """
        if language == 'pt':
            logger.info("TelegramService: send_error_message in Portuguese")
            error_message = (
                '<b>Ocorreu um erro ao processar sua solicitação.</b>'
                'Por favor, tente novamente mais tarde.'
            )
        if language == 'en':
            error_message = (
                '<b>An error occurred while processing your request.</b>'
                'Please try again later.'
            )

        try:
            self.send_message_html(
                chat_id=chat_id,
                text=error_message
            )
            logger.info(f"TelegramService: Mensagem de erro enviada para chat_id {chat_id}")
        except Exception as e:
            logger.error(f"TelegramService Error ao enviar mensagem de erro: {e}")
            raise Exception(f'Erro ao enviar mensagem de erro para o Telegram: {e}')
        
    def send_no_link_message(self, chat_id, language='pt'):
        
        if language == 'pt':
            reply_text = 'Erro ao analisar o link:, por favor tente novamente mais tarde.'
        if language == 'en':
            reply_text = 'Error analyzing the link, please try again later.'

        reply_text_html = f'<b>{reply_text}</b>'
        try:
            self.send_message_html(
                chat_id=chat_id,
                text=reply_text_html
            )
            logger.info(f"TelegramService: Mensagem de erro enviada para chat_id {chat_id}")
        except Exception as e:
            logger.error(f"TelegramService Error ao enviar mensagem de erro: {e}")
            raise Exception(f'Erro ao enviar mensagem de erro para o Telegram: {e}')

    # def send_message_limit(self, chat_id):
    #     menssage = 'Você atingiu seu limite mensal de pesquisas, considere fazer um upgrade para continuar usando o bot.'
    #     upgrade_link = 'https://eciladabot.com.br/'
    #     text = f'{menssage}\n\nPara fazer saber mais, acesse: {upgrade_link}'
    #     try:
    #         requests.post(self.send_message_url, json={
    #             'chat_id': chat_id,
    #             'text': text,
    #         })
    #     except Exception as e:
    #         raise Exception(f'Erro ao enviar mensagem para o Telegram: {e}')
    

    # def send_hello(self, chat_id):
    #     menssage = 'Bem vindo ao É Cilada Bot, seu bot para detectar golpes e fraudes na internet.\n\nPara começar, envie o link que deseja verificar.'
    #     try:
    #         requests.post(self.send_message_url, json={
    #             'chat_id': chat_id,
    #             'text': menssage,
    #         })
    #     except Exception as e:
    #         raise Exception(f'Erro ao enviar mensagem para o Telegram: {e}')
        
    # def send_init_process(self, chat_id):
    #     menssage = 'Estou investingando o link.\n\n aguarde um momento isso não deve demorar.'
    #     try:
    #         requests.post(self.send_message_url, json={
    #             'chat_id': chat_id,
    #             'text': menssage,
    #         })
    #     except Exception as e:
    #         raise Exception(f'Erro ao enviar mensagem para o Telegram: {e}')
        
        
    # def send_login(self, chat_id):
    #     menssage = 'Por favor para começar a usar envie: /start'
    #     try:
    #         requests.post(self.send_message_url, json={
    #             'chat_id': chat_id,
    #             'text': menssage,
    #         })
    #     except Exception as e:
    #         raise Exception(f"Erro ao enviar menssagem de explicação de como iniciar")

    # def send_bilingual_message(self, chat_id, portuguese_text, english_text):
    #     """
    #     Envia duas mensagens: uma em português e outra em inglês
    #     """
    #     try:
    #         # Envia mensagem em português
    #         requests.post(self.send_message_url, json={
    #             'chat_id': chat_id,
    #             'text': portuguese_text,
    #         })
            
    #         # Envia mensagem em inglês
    #         requests.post(self.send_message_url, json={
    #             'chat_id': chat_id,
    #             'text': english_text,
    #         })
            
    #         logger.info(f"TelegramService: Mensagens bilíngues enviadas para chat_id {chat_id}")
            
    #     except Exception as e:
    #         logger.error(f"TelegramService Error ao enviar mensagens bilíngues: {e}")
    #         raise Exception(f'Erro ao enviar mensagens bilíngues para o Telegram: {e}')

    # def send_language_selection(self, chat_id):
    #     """
    #     Envia mensagem com botões para seleção de idioma
    #     """
    #     try:
    #         text = "🌍 Escolha seu idioma / Choose your language / Elige tu idioma"
    #         keyboard = {
    #             'inline_keyboard': [
    #                 [
    #                     {'text': '🇧🇷 Português', 'callback_data': 'idioma:pt'},
    #                     {'text': '🇺🇸 English', 'callback_data': 'idioma:en'}
    #                 ],
    #                 [
    #                     {'text': '🇪🇸 Español', 'callback_data': 'idioma:es'}
    #                 ]
    #             ]
    #         }
            
    #         response = requests.post(self.send_message_url, json={
    #             'chat_id': chat_id,
    #             'text': text,
    #             'reply_markup': keyboard
    #         })
            
    #         logger.info(f"TelegramService: Seleção de idioma enviada para chat_id {chat_id}")
    #         return response.json()
            
    #     except Exception as e:
    #         logger.error(f"TelegramService Error ao enviar seleção de idioma: {e}")
    #         raise Exception(f'Erro ao enviar seleção de idioma: {e}')
