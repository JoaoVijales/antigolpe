import logging
import os
import time
from openai import OpenAI
from django.conf import settings
from ..models import AppSetting, PromptTemplate

logger = logging.getLogger('myapp')

class OpenAIService:
    def __init__(self, model_name=None, prompt_template=None, system_message=None):
        api_key = os.environ.get('OPENAI_API_KEY') or getattr(settings, 'OPENAI_API_KEY', None)
        if not api_key:
            raise ValueError("OPENAI_API_KEY não configurada nas variáveis de ambiente ou settings.")
        self.client = OpenAI(api_key=api_key)

        self.model_name = model_name if model_name is not None else self.get_setting('openai_model_name', 'gpt-4o')
        self.prompt_template = prompt_template
        self.system_message = system_message if system_message is not None else self.get_setting('openai_system_prompt', default=self._get_default_system_message())

        self.assistant_id = self.get_setting('openai_assistant_id')  # Deve estar salvo no banco
        if not self.assistant_id:
            raise ValueError("Assistant ID não configurado. Salve em AppSetting com a chave 'openai_assistant_id'.")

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

    def get_setting(self, key, default=None):
        try:
            setting = AppSetting.objects.get(key=key)
            return setting.value
        except AppSetting.DoesNotExist:
            return default

    def analyze_link(self, link: str) -> str:
        if self.prompt_template is not None:
            prompt_template = self.prompt_template
            logger.info("Usando prompt template fornecido na inicialização.")
        else:
            try:
                active_prompt = PromptTemplate.objects.get(is_active=True)
                prompt_template = active_prompt.template
                logger.info(f"Usando prompt template ativo: {active_prompt.name}")
            except PromptTemplate.DoesNotExist:
                prompt_template = """Analise o link abaixo:

🔗 Link: {link}

---
🔍 Classificação: [Seguro | Suspeito | Golpe | Inconclusivo]  
💬 Motivo: [Explique brevemente]  
✅ Recomendação: [O que o usuário deve fazer]  
---"""
                logger.info("Nenhum prompt template ativo encontrado. Usando prompt padrão.")
            except PromptTemplate.MultipleObjectsReturned:
                active_prompts = PromptTemplate.objects.filter(is_active=True)
                prompt_template = active_prompts.first().template
                logger.warning("Múltiplos prompts ativos encontrados. Usando o primeiro.")

        prompt = prompt_template.format(link=link)

        try:
            thread = self.client.beta.threads.create()
            self.client.beta.threads.messages.create(
                thread_id=thread.id,
                role="user",
                content=prompt
            )

            run = self.client.beta.threads.runs.create(
                thread_id=thread.id,
                assistant_id=self.assistant_id
            )

            while True:
                run_status = self.client.beta.threads.runs.retrieve(thread_id=thread.id, run_id=run.id)
                if run_status.status == "completed":
                    break
                elif run_status.status == "failed":
                    logger.error("Execução do assistant falhou.")
                    return "Erro ao processar o link."
                time.sleep(1)

            messages = self.client.beta.threads.messages.list(thread_id=thread.id)
            for message in messages.data[::-1]:
                if message.role == "assistant":
                    return message.content[0].text.value.strip()

            return "Nenhuma resposta encontrada."

        except Exception as e:
            logger.error(f"Erro ao usar Assistants API: {e}")
            return f"Erro ao processar o link: {e}"
