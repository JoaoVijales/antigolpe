import os
from django.apps import AppConfig
import firebase_admin
from firebase_admin import credentials
from django.conf import settings

class WhatsappBotConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'whatsapp_bot'

    def ready(self):
        """Inicializa o Firebase Admin SDK quando a aplicação Django está pronta."""
        
        relative_path = settings.FIREBASE_SERVICE_ACCOUNT_PATH
        firebase_service_account_path = settings.BASE_DIR.joinpath(relative_path)

        if not firebase_admin._apps:
            if firebase_service_account_path.exists():
                try:
                    cred = credentials.Certificate(str(firebase_service_account_path))
                    firebase_admin.initialize_app(cred)
                    print("Firebase Admin SDK inicializado com sucesso.")
                except Exception as e:
                    print(f"Erro ao inicializar Firebase Admin SDK com arquivo local: {e}")
            else:
                print(f"Arquivo de credenciais do Firebase não encontrado em: {firebase_service_account_path}. Firebase Admin SDK NÃO inicializado.")
        else:
             print("Firebase Admin SDK já inicializado.")
        
        import whatsapp_bot.signals