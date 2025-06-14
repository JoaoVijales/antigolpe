import requests
from django.conf import settings

class TelegramService:
    def __init__(self):
        self.access_token = settings.TELEGRAM_ACCESS_TOKEN
        self.api_url = f'https://api.telegram.org/bot{self.access_token}'
        self.send_message_url = f'{self.api_url}/sendMessage'

    def send_message(self, chat_id, text):
        try:
            requests.post(self.send_message_url, json={
                'chat_id': chat_id,
                'text': text
            })
        except Exception as e:
            print(f'Erro ao enviar mensagem para o Telegram: {e}')

    def send_message_limit(self, chat_id):
        menssage = 'Você atingiu seu limite mensal de pesquisas, considere fazer um upgrade para continuar usando o bot.'
        upgrade_link = ''
        text = f'{menssage}\n\nPara fazer o upgrade, acesse: {upgrade_link}'
        try:
            requests.post(self.send_message_url, json={
                'chat_id': chat_id,
                'text': text
            })
        except Exception as e:
            print(f'Erro ao enviar mensagem para o Telegram: {e}')
    

    def send_hello(self, chat_id):
        menssage = 'Bem vindo ao É Cilada Bot, seu bot para detectar golpes e fraudes na internet.\n\nPara começar, envie o link que deseja verificar.'
        try:
            requests.post(self.send_message_url, json={
                'chat_id': chat_id,
                'text': menssage
            })
        except Exception as e:
            print(f'Erro ao enviar mensagem para o Telegram: {e}')
