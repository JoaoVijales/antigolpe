from django.test import TestCase
from scam_detector.models import AppSetting, PromptTemplate

class AppSettingModelTest(TestCase):
    def setUp(self):
        # Configuração inicial para os testes de AppSetting
        AppSetting.objects.create(key='test_key', value='test_value')

    def test_app_setting_creation(self):
        setting = AppSetting.objects.get(key='test_key')
        self.assertEqual(setting.value, 'test_value')

    def test_app_setting_unique_key(self):
        with self.assertRaises(Exception): # Deve levantar exceção ao tentar criar com a mesma chave
            AppSetting.objects.create(key='test_key', value='another_value')

    def test_app_setting_str_representation(self):
        setting = AppSetting.objects.get(key='test_key')
        self.assertEqual(str(setting), 'test_key')

class PromptTemplateModelTest(TestCase):
    def setUp(self):
        # Configuração inicial para os testes de PromptTemplate
        PromptTemplate.objects.create(name='active_prompt', template='Active {link}', is_active=True)
        PromptTemplate.objects.create(name='inactive_prompt', template='Inactive {link}', is_active=False)

    def test_prompt_template_creation(self):
        active_prompt = PromptTemplate.objects.get(name='active_prompt')
        self.assertEqual(active_prompt.template, 'Active {link}')
        self.assertTrue(active_prompt.is_active)

        inactive_prompt = PromptTemplate.objects.get(name='inactive_prompt')
        self.assertEqual(inactive_prompt.template, 'Inactive {link}')
        self.assertFalse(inactive_prompt.is_active)

    def test_prompt_template_unique_name(self):
        with self.assertRaises(Exception): # Deve levantar exceção ao tentar criar com o mesmo nome
            PromptTemplate.objects.create(name='active_prompt', template='Another {link}')

    def test_prompt_template_str_representation(self):
        active_prompt = PromptTemplate.objects.get(name='active_prompt')
        self.assertEqual(str(active_prompt), 'active_prompt')

    def test_multiple_active_prompts(self):
        # Cria um segundo prompt ativo - a lógica da aplicação deve lidar com isso (ex: pegar o primeiro)
        # Este teste verifica se o modelo permite, o que é importante saber.
        PromptTemplate.objects.create(name='another_active_prompt', template='Another active {link}', is_active=True)
        active_prompts = PromptTemplate.objects.filter(is_active=True)
        self.assertEqual(active_prompts.count(), 2)
        # Note: A lógica de qual prompt ativo é escolhido é testada no OpenAIService, não aqui no modelo. 