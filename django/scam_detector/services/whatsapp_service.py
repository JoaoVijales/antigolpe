import os
import logging
import requests
from ..models import WhatsAppSetting


logger = logging.getLogger(__name__)

class WhatsappService:
    def __init__(self):
        
        self.access_token = self.get_setting('WHATSAPP_ACCESS_TOKEN').long_value
        self.phone_number_id = self.get_setting('WHATSAPP_PHONE_NUMBER_ID').value
        if not self.access_token or not self.phone_number_id:
            raise ValueError("WHATSAPP_ACCESS_TOKEN ou WHATSAPP_PHONE_NUMBER_ID não configurados nas variáveis de ambiente.")

        self.api_url = f'https://graph.facebook.com/v19.0/{self.phone_number_id}/messages'
        self.headers = {
            'Authorization': f'Bearer {self.access_token}',
            'Content-Type': 'application/json'
        }

    def get_setting(self, key, default=None):
        try:
            setting = WhatsAppSetting.objects.get(key=key)
            return setting
        except WhatsAppSetting.DoesNotExist:
            return default

    def constructor_send_message(self, to_number: str, payload: dict):
        try:
            response = requests.post(self.api_url, headers=self.headers, json=payload)
            response.raise_for_status() # Levanta um erro para códigos de status ruins (4xx ou 5xx)
            logger.info(f'Mensagem enviada com sucesso para {to_number}')
            logger.info('Resposta da API do WhatsApp: %s', response.json())
            return response.json()
        except requests.exceptions.RequestException as e:
            logger.error(f'Erro ao enviar mensagem para o WhatsApp: {e}')
            return {"error": str(e)}
        except Exception as e:
            logger.error(f'Ocorreu um erro inesperado: {e}')
            return {"error": str(e)}


    def send_hello_message(self, to_number: str, language: str):
        if language == 'pt':
            body = "Olá! Eu sou o É Cilada Bot, um assistente virtual especializado em segurança cibernética. Estou aqui para ajudar você a identificar links suspeitos e proteger sua segurança online."
        else:
            body = "Hello! I am the É Cilada Bot, a virtual assistant specialized in cybersecurity. I am here to help you identify suspicious links and protect your online security."

        payload = {
            "messaging_product": "whatsapp",
            "to": to_number,
            "type": "text",
            "text": {
                "body": body
            }
        }

        response = self.constructor_send_message(to_number, payload)
        return response

    def send_language_buttons(self, to_number: str):
        payload = {
            "messaging_product": "whatsapp",
            "to": to_number,
            "type": "interactive",
            "interactive": {
                "type": "button",
                "body": {
                    "text": "🗣️ Escolha seu idioma primeiro / Choose your language first"
                },
                "action": {
                    "buttons": [
                        {
                            "type": "reply",
                            "reply": {
                                "id": "lang_ptbr",
                                "title": "🇧🇷 Português"
                            }
                        },
                        {
                            "type": "reply",
                            "reply": {
                                "id": "lang_en",
                                "title": "🇺🇸 English"
                            }
                        }
                    ]
                }
            }
        }
        response = self.constructor_send_message(to_number, payload)
        if 'error' in response:
            logger.error(f"Erro ao enviar botões de idioma: {response['error']}")
        else:
            logger.info(f"Resposta da API do WhatsApp ao enviar botões de idioma: {response}")
        return response
    
    def send_selected_language_message(self, to_number: str, language: str):
        if language == 'pt':
            body = "Idioma definido como Português. Agora você pode enviar links para análise."
        else:
            body = "Language set to English. You can now send links for analysis."

        payload = {
            "messaging_product": "whatsapp",
            "to": to_number,
            "type": "text",
            "text": {
                "body": body
            }
        }

        response = self.constructor_send_message(to_number, payload)
        if 'error' in response:
            logger.error(f"Erro ao enviar mensagem de confirmação de idioma: {response['error']}")
        else:
            logger.info(f"Resposta da API do WhatsApp ao enviar mensagem de confirmação de idioma: {response}")
        return response
    

    def send_calmess_message(self, to_number: str, language: str):

        if language == 'pt':
            body = "Estamos analisando o link. Por favor, aguarde alguns instantes."
        else:
            body = "We are analyzing the link. Please wait a moment."
        
        payload = {
            "messaging_product": "whatsapp",
            "to": to_number,
            "type": "text",
            "text": {
                "body": body
            }
        }

        response = self.constructor_send_message(to_number, payload)
        return response
    def send_link_analysis(self, to_number: str, analysis: str):
        payload = {
            "messaging_product": "whatsapp",
            "to": to_number,
            "type": "text",
            "text": {
                "body": analysis
            }
        }
        response = self.constructor_send_message(to_number, payload)
        if 'error' in response:
            logger.error(f"Erro ao enviar análise do link: {response['error']}")
        else:
            logger.info(f"Resposta da API do WhatsApp ao enviar análise do link: {response}")

    def send_limit_reached_message(self, to_number: str, language: str):
        if language == 'pt':
            body = "❌ Limite de buscas atingido. Por favor, considere fazer um upgrade para continuar."
        else:
            body = "❌ Search limit reached. Please consider upgrading to continue."

        payload = {
            "messaging_product": "whatsapp",
            "to": to_number,
            "type": "text",
            "text": {
                "body": body
            }
        }
        response = self.constructor_send_message(to_number, payload)
        if 'error' in response:
            logger.error(f"Erro ao enviar mensagem de limite atingido: {response['error']}")
        else:
            logger.info(f"Resposta da API do WhatsApp ao enviar mensagem de limite atingido: {response}")
        return response

    def send_error_message_analizy(self, to_number: str, error_message: str, language: str):
        if language == 'pt':
            body = f"❗️ Ocorreu um erro ao analisar o link. Por favor, tente novamente mais tarde."
        else:
            body = f"❗️ An error occurred while analyzing the link. Please try again later."

        payload = {
            "messaging_product": "whatsapp",
            "to": to_number,
            "type": "text",
            "text": {
                "body": body
            }
        }
        response = self.constructor_send_message(to_number, payload)
        if 'error' in response:
            logger.error(f"Erro ao enviar mensagem de erro de análise: {response['error']}")
        else:
            logger.info(f"Resposta da API do WhatsApp ao enviar mensagem de erro de análise: {response}")


    def send_no_link_message(self, to_number: str, language: str):
        if language == 'pt':
            body = "Por favor, envie um link para que eu possa verificar se é um golpe."
        else:
            body = "Please send a link for me to check if it is a scam."

        payload = {
            "messaging_product": "whatsapp",
            "to": to_number,
            "type": "text",
            "text": {
                "body": body
            }
        }

        response = self.constructor_send_message(to_number, payload)
        if 'error' in response:
            logger.error(f"Erro ao enviar mensagem de solicitação de link: {response['error']}")
        else:
            logger.info(f"Resposta da API do WhatsApp ao enviar mensagem de solicitação de link: {response}")



    def edit_message(self, to_number: str, message_id: str, new_body: str):
        pass

    