from twilio.rest import Client
import os

class TwilioService:
    def __init__(self):
        # Encontre suas credenciais Account SID e Auth Token em twilio.com/console
        self.account_sid = os.environ.get('TWILIO_ACCOUNT_SID')
        self.auth_token = os.environ.get('TWILIO_AUTH_TOKEN')
        self.phone_number = os.environ.get('TWILIO_PHONE_NUMBER')
        if not self.account_sid or not self.auth_token:
            raise ValueError("TWILIO_ACCOUNT_SID e TWILIO_AUTH_TOKEN devem ser definidos nas variáveis de ambiente.")
        self.client = Client(self.account_sid, self.auth_token)

    def send_message(self, to_number: str, body: str, from_number: str | None = None):
        """Envia uma mensagem via Twilio."""
        try:
            # Use o from_number fornecido, ou o número padrão da instância se nenhum for fornecido
            sender_number = from_number if from_number else self.phone_number
            if not sender_number:
                 raise ValueError("O número de envio (from_number) não foi fornecido e o número padrão da instância não está definido.")

            message = self.client.messages.create(
                to=to_number,
                from_= '+16184238032',
                body=body
            )
            print(f"Mensagem enviada com sucesso! SID: {message}")
            return message.sid
        except Exception as e:
            print(f"Erro ao enviar mensagem via Twilio: {e}")
            return None


