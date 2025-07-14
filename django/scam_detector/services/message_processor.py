import logging
import re
from django.conf import settings

from .whatsapp_service import WhatsappService
from .openai_service import OpenAIService
from .twilio_service import TwilioService
from .telegram_service import TelegramService
from whatsapp_bot.models import UserProfile
from whatsapp_bot.utils import format_phone_number
from whatsapp_bot.services import UserProfileService

logger = logging.getLogger('myapp')

class MessageProcessor:
    def __init__(self):
        self.openai_service = OpenAIService()
        self.twilio_service = TwilioService()
        self.telegram_service = TelegramService()
        self.whatsapp_service = WhatsappService()

    # ver implemntaçao correta para enviar mennsagem pelo whatsapp
    # ver se é send_whatsapp_message ou outra funçao
    def send_whatsapp_message(self, to_number, body):
        twilio_from_number = getattr(settings, 'TWILIO_WHATSAPP_FROM_NUMBER', 'YOUR_TWILIO_PHONE_NUMBER')
        self.twilio_service.send_whatsapp_message(to_number=to_number, body=body, from_number=twilio_from_number)

    def _send_message(self, to_number, body):
        twilio_from_number = getattr(settings, 'TWILIO_WHATSAPP_FROM_NUMBER', 'YOUR_TWILIO_PHONE_NUMBER')
        print(f"Enviando mensagem para {to_number}: {body}")
        self.twilio_service.send_message(to_number=to_number, body=body, from_number=twilio_from_number)

    def strategy_language(self, user_profile: UserProfile):
        if not user_profile.language or user_profile.language not in ['pt', 'en']:
            language = 'English'
        if user_profile.language == 'pt':
            language = 'Português'
        elif user_profile.language == 'en':
            language = 'English'

        return language

    def process_inbound_message(self, message_body: str, user_profile: UserProfile, telegram_chat_id: str = None, from_number: str = None):
        print(f'[MessageProcessor] Processando mensagem inbound (Twilio) de {from_number}: {message_body}')
        link = self._extract_link(message_body)
        if link:
            logger.info(f'Link encontrado: {link}')
            try:
                language = self.strategy_language(user_profile)

                if telegram_chat_id != None:
                    message_provider = 'telegram'
                else:
                    message_provider = 'whatsapp'

                openai_analysis = self.openai_service.analyze_link(
                    link=link, 
                    language=language, 
                    message_provider=message_provider
                    )
            
                if type(openai_analysis) != Exception:
                   UserProfileService.update_user_searchs(user_profile)

            except Exception as e:
                if telegram_chat_id != None:
                    self.telegram_service.send_error_message(
                        chat_id=telegram_chat_id,
                        language=user_profile.language
                    )
                else:
                    self.whatsapp_service.send_error_message_analizy(
                        to_number=from_number, 
                        language=user_profile.language
                    )
                logger.error(f'Erro ao analisar o link: {e} ')
        else:
            if telegram_chat_id != None:
                self.telegram_service.send_no_link_message(
                    chat_id=telegram_chat_id,
                    language=user_profile.language
                )
            else:
                self.whatsapp_service.send_no_link_message(
                    to_number=from_number, 
                    language=user_profile.language
                )
            logger.info('Nenhum link encontrado. Enviando mensagem padrão.')

        if telegram_chat_id != None:
            self.telegram_service.constructor_send_menssage(telegram_chat_id, openai_analysis, parse_mode='HTML')
        else:
            self.whatsapp_service.send_link_analysis(
                to_number=from_number,
                analysis=openai_analysis
            )

    def process_send_code_assert(self, from_number: str, code: str):
        print(f'[MessageProcessor] Processando mensagem inbound (Twilio) de {from_number}: {code}')
        e164_from_number = format_phone_number(from_number)
        self._send_message(e164_from_number, f'Código de verificação: {code}')


    def _extract_link(self, text: str) -> str | None:
        url_pattern = r'http[s]?://(?:[a-zA-Z]|[0-9]|[$-_@.&+]|[!*\(\),]|(?:%[0-9a-fA-F][0-9a-fA-F]))+'
        match = re.search(url_pattern, text)
        if match:
            return match.group(0)
        return None 
