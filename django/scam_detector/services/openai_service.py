import logging
import os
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

        self.model_name = model_name if model_name is not None else self.get_setting(
            'openai_model_name', 'gpt-4o-search-preview'
        )
        self.prompt_template = prompt_template
        self.system_message = system_message if system_message is not None else self.get_setting(
            'openai_system_prompt', default=self._get_default_system_message()
        )
        self.whatsapp_example = self.get_setting(
            'whatsapp_example_message'
        )
        self.telegram_example = self.get_setting(
            'telegram_example_message'
        )

    def strategy_response_example(self, message_provider:str) -> str:
        if message_provider == "whatsapp":
            return self.whatsapp_example
        elif message_provider == "telegram":
            return self.telegram_example
        else:
            return """Sempre responda no formato:
---
🔍 Classificação: [Seguro | Suspeito | Golpe | Inconclusivo]  
💬 Motivo: [Explique brevemente]  
✅ Recomendação: [Orientação simples]  
---

Se não houver dados suficientes, use "Inconclusivo".
"""



    def _get_default_system_message(self):
        """
        modificar o system no banco de dados para incluir o response_example antes de subir para produção
        """

        return """Você é um agente virtual especializado em segurança cibernética. Sua tarefa é analisar links enviados pelos usuários para identificar se são seguros, suspeitos ou golpes.

Siga estas etapas:
1. Verifique se o domínio do link é suspeito.
2. Consulte fontes como Reclame Aqui, listas de phishing, etc.
3. Avalie o conteúdo da página (se disponível).
4. Analise o contexto da mensagem (se houver).

{response_example}
"""

    def get_setting(self, key, default=None):
        try:
            setting = AppSetting.objects.get(key=key)
            return setting.value
        except AppSetting.DoesNotExist:
            return default

    def analyze_link(self, link: str, language:str, message_provider:str="telegram") -> str:
        if self.prompt_template:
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

---

Idioma da resposta: {language}
"""
                logger.info("Nenhum prompt template ativo encontrado. Usando prompt padrão.")
            except PromptTemplate.MultipleObjectsReturned:
                active_prompts = PromptTemplate.objects.filter(is_active=True)
                prompt_template = active_prompts.first().template
                logger.warning("Múltiplos prompts ativos encontrados. Usando o primeiro.")

        prompt = prompt_template.format(link=link, language=language)
        response_example=self.strategy_response_example(message_provider)
        system = self.system_message.format(
            response_example=response_example
        )

        try:
            response = self.client.chat.completions.create(
                model=self.model_name,
                messages=[
                    {"role": "system", "content": system},
                    {"role": "user", "content": prompt}
                ],
                web_search_options={}  # ativa a busca na web
            )
            return response.choices[0].message.content.strip()
        except Exception as e:
            logger.error(f"Erro ao chamar a API da OpenAI: {e}")
            return f"Erro ao processar o link: {e}"
