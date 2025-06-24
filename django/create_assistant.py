import os
import sys
import django

# Caminho para o projeto Django (raiz)
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'whatsapp_bot.settings')

django.setup()

from openai import OpenAI
from scam_detector.models import AppSetting  # Ajuste para o nome real do seu app

def _get_default_system_message(self):
    return (""" Você é um agente virtual especializado em segurança cibernética. Sua tarefa é analisar links enviados pelos usuários para identificar se são seguros, suspeitos ou golpes.

Siga estas etapas ao fazer a análise:
1. Verifique se o domínio do link é suspeito.
2. Consulte fontes como Reclame Aqui, listas de phishing, etc.
3. Avalie o conteúdo da página (se disponível).
4. Analise o contexto da mensagem (se houver).

Sempre responda no formato:
---
🔍 Classificação: [Seguro | Suspeito | Golpe | Inconclusivo]  
💬 Motivo: [Explique brevemente]  
✅ Recomendação: [Orientação simples]  
---

Se não houver dados suficientes, use "Inconclusivo".
""")

def create_assistant_and_save():
    api_key = os.environ.get('OPENAI_API_KEY')
    if not api_key:
        raise ValueError("OPENAI_API_KEY não configurada no ambiente")

    client = OpenAI(api_key=api_key)

    print("Criando assistant com ferramenta de browsing ativada...")
    assistant = client.beta.assistants.create(
        name="Agente de Análise de Links",
        instructions= _get_default_system_message(),
        model="gpt-4o",
        tools=[{"type": "browser"}]
    )
    print(f"Assistant criado com ID: {assistant.id}")

    # Salva no banco
    setting, created = AppSetting.objects.update_or_create(
        key='openai_assistant_id',
        defaults={'value': assistant.id}
    )
    if created:
        print("Assistant ID salvo no banco com chave 'openai_assistant_id'.")
    else:
        print("Assistant ID atualizado no banco.")

if __name__ == "__main__":
    try:
        create_assistant_and_save()
    except Exception as e:
        print(f"Erro ao criar assistant: {e}")
