import os
import requests

class WhatsappService:
    def __init__(self):
        self.access_token = os.environ.get('WHATSAPP_ACCESS_TOKEN')
        self.phone_number_id = os.environ.get('WHATSAPP_PHONE_NUMBER_ID') # Precisamos adicionar essa config no .env e settings
        if not self.access_token or not self.phone_number_id:
            raise ValueError("WHATSAPP_ACCESS_TOKEN ou WHATSAPP_PHONE_NUMBER_ID não configurados nas variáveis de ambiente.")

        self.api_url = f'https://graph.facebook.com/v19.0/{self.phone_number_id}/messages'

    def send_message(self, to_number: str, body: str):
        headers = {
            'Authorization': f'Bearer {self.access_token}',
            'Content-Type': 'application/json'
        }

        payload = {
            'messaging_product': 'whatsapp',
            'to': to_number,
            'type': 'text',
            'text': {'body': body}
        }

        try:
            response = requests.post(self.api_url, headers=headers, json=payload)
            response.raise_for_status() # Levanta um erro para códigos de status ruins (4xx ou 5xx)
            print(f'Mensagem enviada com sucesso para {to_number}')
            print('Resposta da API do WhatsApp:', response.json())
        except requests.exceptions.RequestException as e:
            print(f'Erro ao enviar mensagem para o WhatsApp: {e}')
        except Exception as e:
            print(f'Ocorreu um erro inesperado: {e}') 