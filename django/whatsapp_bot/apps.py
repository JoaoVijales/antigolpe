# whatsapp_bot/apps.py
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
        # O nome do arquivo da chave de conta de serviço do Firebase na raiz do projeto
        firebase_service_account_filename = os.getenv('FIREBASE_SERVICE_ACCOUNT_PATH')
        # Construa o caminho completo usando BASE_DIR
        firebase_service_account_path = settings.BASE_DIR.joinpath(firebase_service_account_filename)

        # Verifica se o Firebase Admin SDK já foi inicializado para evitar re-inicialização
        if not firebase_admin._apps:
            # Verifica se o arquivo de credenciais existe
            if firebase_service_account_path.exists():
                try:
                    # Use credentials.Certificate com o caminho do arquivo JSON da chave
                    cred = credentials.Certificate(str(firebase_service_account_path))
                    firebase_admin.initialize_app(cred)
                    print("Firebase Admin SDK inicializado com sucesso.")
                except Exception as e:
                    # Loga um erro se a inicialização falhar
                    print(f"Erro ao inicializar Firebase Admin SDK com arquivo local: {e}")
            else:
                # Loga um aviso se o arquivo não for encontrado
                print(f"Arquivo de credenciais do Firebase não encontrado em: {firebase_service_account_path}. Firebase Admin SDK NÃO inicializado.")
        else:
             # Loga se o SDK já estiver inicializado (útil para debugging)
             print("Firebase Admin SDK já inicializado.") 