import os
from unittest.mock import patch, MagicMock
from django.test import TestCase
from django.conf import settings

from scam_detector.services.openai_service import OpenAIService
from scam_detector.models import AppSetting, PromptTemplate

# Configure Django settings for tests if needed (e.g., SECRET_KEY)
# settings.configure()

class OpenAIServiceTest(TestCase):

    @patch('scam_detector.services.openai_service.os.environ.get')
    @patch('scam_detector.services.openai_service.getattr')
    @patch('scam_detector.services.openai_service.OpenAI')
    def test_initialization_with_env_var(self, mock_openai, mock_getattr, mock_getenv):
        mock_getenv.return_value = 'fake_api_key'
        service = OpenAIService()
        mock_getenv.assert_called_with('OPENAI_API_KEY')
        mock_getattr.assert_not_called() # Should not be called if env var is present
        mock_openai.assert_called_once_with(api_key='fake_api_key')

    @patch('scam_detector.services.openai_service.os.environ.get', return_value=None)
    @patch('scam_detector.services.openai_service.getattr')
    @patch('scam_detector.services.openai_service.OpenAI')
    def test_initialization_with_settings(self, mock_openai, mock_getattr, mock_getenv):
        mock_getattr.return_value = 'fake_settings_api_key'
        service = OpenAIService()
        mock_getenv.assert_called_with('OPENAI_API_KEY')
        mock_getattr.assert_called_with(settings, 'OPENAI_API_KEY', None)
        mock_openai.assert_called_once_with(api_key='fake_settings_api_key')

    @patch('scam_detector.services.openai_service.os.environ.get', return_value=None)
    @patch('scam_detector.services.openai_service.getattr', return_value=None)
    @patch('scam_detector.services.openai_service.OpenAI')
    def test_initialization_raises_error_if_no_api_key(self, mock_openai, mock_getattr, mock_getenv):
        with self.assertRaises(ValueError) as cm:
            OpenAIService()
        self.assertIn('OPENAI_API_KEY não configurada', str(cm.exception))
        mock_openai.assert_not_called()

    @patch('scam_detector.services.openai_service.AppSetting.objects.get')
    def test_get_setting_exists(self, mock_get):
        mock_setting = MagicMock()
        mock_setting.value = 'setting_value'
        mock_get.return_value = mock_setting
        service = OpenAIService()
        value = service.get_setting('test_key', 'default')
        mock_get.assert_called_once_with(key='test_key')
        self.assertEqual(value, 'setting_value')

    @patch('scam_detector.services.openai_service.AppSetting.objects.get')
    def test_get_setting_does_not_exist(self, mock_get):
        mock_get.side_effect = AppSetting.DoesNotExist
        service = OpenAIService()
        value = service.get_setting('test_key', 'default')
        mock_get.assert_called_once_with(key='test_key')
        self.assertEqual(value, 'default')

    @patch('scam_detector.services.openai_service.OpenAIService.get_setting', side_effect=lambda key, default: default) # Mock get_setting to return defaults
    @patch('scam_detector.services.openai_service.PromptTemplate.objects.get')
    @patch('scam_detector.services.openai_service.OpenAI')
    def test_analyze_link_with_active_prompt(self, mock_openai, mock_prompt_get, mock_get_setting):
        # Mock PromptTemplate.objects.get to return an active prompt
        mock_prompt = MagicMock()
        mock_prompt.template = 'Analyze this: {link}'
        mock_prompt_get.return_value = mock_prompt
        mock_prompt_get.side_effect = lambda is_active: mock_prompt if is_active else PromptTemplate.DoesNotExist

        # Mock the OpenAI client and its response
        mock_client_instance = MagicMock()
        mock_openai.return_value = mock_client_instance
        mock_response = MagicMock()
        mock_response.choices = [MagicMock()]
        mock_response.choices[0].message.content = 'Analysis result'
        mock_client_instance.chat.completions.create.return_value = mock_response

        service = OpenAIService()
        link = 'http://example.com'
        result = service.analyze_link(link)

        mock_prompt_get.assert_any_call(is_active=True)
        mock_get_setting.assert_any_call('openai_model_name', 'gpt-4o')
        mock_get_setting.assert_any_call('openai_system_prompt', default='Você é um assistente que analisa links em busca de golpes.')

        expected_prompt = 'Analyze this: http://example.com'
        mock_client_instance.chat.completions.create.assert_called_once_with(
            model='gpt-4o', # Using default as get_setting is mocked
            messages=[
                {"role": "system", "content": 'Você é um assistente que analisa links em busca de golpes.'}, # Using default
                {"role": "user", "content": expected_prompt}
            ]
        )
        self.assertEqual(result, 'Analysis result')

    @patch('scam_detector.services.openai_service.OpenAIService.get_setting', side_effect=lambda key, default: default) # Mock get_setting to return defaults
    @patch('scam_detector.services.openai_service.PromptTemplate.objects.get')
    @patch('scam_detector.services.openai_service.OpenAI')
    def test_analyze_link_with_default_prompt(self, mock_openai, mock_prompt_get, mock_get_setting):
        # Mock PromptTemplate.objects.get to raise DoesNotExist (no active prompt)
        mock_prompt_get.side_effect = PromptTemplate.DoesNotExist

        # Mock the OpenAI client and its response
        mock_client_instance = MagicMock()
        mock_openai.return_value = mock_client_instance
        mock_response = MagicMock()
        mock_response.choices = [MagicMock()]
        mock_response.choices[0].message.content = 'Analysis result using default prompt'
        mock_client_instance.chat.completions.create.return_value = mock_response

        service = OpenAIService()
        link = 'http://example.com'
        result = service.analyze_link(link)

        mock_prompt_get.assert_called_once_with(is_active=True)
        mock_get_setting.assert_any_call('openai_model_name', 'gpt-4o')
        mock_get_setting.assert_any_call('openai_system_prompt', default='Você é um assistente que analisa links em busca de golpes.')

        expected_prompt = 'Analise este link para possíveis golpes ou atividades maliciosas: http://example.com. Responda apenas com uma análise concisa sobre a segurança do link, indicando se parece ser seguro ou potencialmente perigoso e por quê.'
        mock_client_instance.chat.completions.create.assert_called_once_with(
            model='gpt-4o', # Using default as get_setting is mocked
            messages=[
                {"role": "system", "content": 'Você é um assistente que analisa links em busca de golpes.'}, # Using default
                {"role": "user", "content": expected_prompt}
            ]
        )
        self.assertEqual(result, 'Analysis result using default prompt')

    @patch('scam_detector.services.openai_service.OpenAIService.get_setting', side_effect=lambda key, default: default) # Mock get_setting to return defaults
    @patch('scam_detector.services.openai_service.PromptTemplate.objects.get')
    @patch('scam_detector.services.openai_service.OpenAI')
    def test_analyze_link_handles_multiple_active_prompts(self, mock_openai, mock_prompt_get, mock_get_setting):
        # Mock PromptTemplate.objects.get to raise MultipleObjectsReturned
        mock_prompt_get.side_effect = PromptTemplate.MultipleObjectsReturned

        # Mock PromptTemplate.objects.filter to return a queryset with one mock prompt
        mock_queryset = MagicMock()
        mock_prompt = MagicMock()
        mock_prompt.template = 'First active {link}'
        mock_prompt.name = 'first_active'
        mock_queryset.first.return_value = mock_prompt
        mock_filter = MagicMock(return_value=mock_queryset)

        with patch('scam_detector.services.openai_service.PromptTemplate.objects.filter', mock_filter):
            # Mock the OpenAI client and its response
            mock_client_instance = MagicMock()
            mock_openai.return_value = mock_client_instance
            mock_response = MagicMock()
            mock_response.choices = [MagicMock()]
            mock_response.choices[0].message.content = 'Analysis result using first active prompt'
            mock_client_instance.chat.completions.create.return_value = mock_response

            service = OpenAIService()
            link = 'http://example.com'
            result = service.analyze_link(link)

            mock_prompt_get.assert_called_once_with(is_active=True)
            mock_filter.assert_called_once_with(is_active=True)
            mock_get_setting.assert_any_call('openai_model_name', 'gpt-4o')
            mock_get_setting.assert_any_call('openai_system_prompt', default='Você é um assistente que analisa links em busca de golpes.')

            expected_prompt = 'First active http://example.com'
            mock_client_instance.chat.completions.create.assert_called_once_with(
                 model='gpt-4o', # Using default as get_setting is mocked
                 messages=[
                     {"role": "system", "content": 'Você é um assistente que analisa links em busca de golpes.'}, # Using default
                     {"role": "user", "content": expected_prompt}
                 ]
             )
            self.assertEqual(result, 'Analysis result using first active prompt')

    @patch('scam_detector.services.openai_service.OpenAIService.get_setting', side_effect=lambda key, default: default) # Mock get_setting to return defaults
    @patch('scam_detector.services.openai_service.PromptTemplate.objects.get')
    @patch('scam_detector.services.openai_service.OpenAI')
    def test_analyze_link_handles_openai_exception(self, mock_openai, mock_prompt_get, mock_get_setting):
        # Mock PromptTemplate.objects.get to return an active prompt
        mock_prompt = MagicMock()
        mock_prompt.template = 'Analyze this: {link}'
        mock_prompt_get.return_value = mock_prompt
        mock_prompt_get.side_effect = lambda is_active: mock_prompt if is_active else PromptTemplate.DoesNotExist

        # Mock the OpenAI client to raise an exception
        mock_client_instance = MagicMock()
        mock_openai.return_value = mock_client_instance
        mock_client_instance.chat.completions.create.side_effect = Exception('OpenAI API Error')

        service = OpenAIService()
        link = 'http://example.com'
        result = service.analyze_link(link)

        mock_prompt_get.assert_any_call(is_active=True)
        mock_get_setting.assert_any_call('openai_model_name', 'gpt-4o')
        mock_get_setting.assert_any_call('openai_system_prompt', default='Você é um assistente que analisa links em busca de golpes.')

        expected_prompt = 'Analyze this: http://example.com'
        mock_client_instance.chat.completions.create.assert_called_once_with(
            model='gpt-4o', # Using default as get_setting is mocked
            messages=[
                {"role": "system", "content": 'Você é um assistente que analisa links em busca de golpes.'}, # Using default
                {"role": "user", "content": expected_prompt}
            ]
        )
        self.assertEqual(result, 'Não foi possível analisar o link no momento.')

import re

from scam_detector.services.message_processor import MessageProcessor

class MessageProcessorTest(TestCase):

    @patch('scam_detector.services.message_processor.OpenAIService')
    @patch('scam_detector.services.message_processor.WhatsappService')
    def test_process_whatsapp_message_with_link(self, MockWhatsappService, MockOpenAIService):
        mock_openai_instance = MockOpenAIService.return_value
        mock_whatsapp_instance = MockWhatsappService.return_value

        mock_openai_instance.analyze_link.return_value = 'Safe link analysis'

        processor = MessageProcessor()
        message_data = {'text': {'body': 'Check this link: http://safelink.com'}}
        from_number = 'whatsapp:+1234567890'

        processor.process_whatsapp_message(message_data, from_number)

        mock_openai_instance.analyze_link.assert_called_once_with('http://safelink.com')
        mock_whatsapp_instance.send_message.assert_called_once_with(
            from_number,
            'Análise do link (http://safelink.com): Safe link analysis'
        )

    @patch('scam_detector.services.message_processor.OpenAIService')
    @patch('scam_detector.services.message_processor.WhatsappService')
    def test_process_whatsapp_message_without_link(self, MockWhatsappService, MockOpenAIService):
        mock_openai_instance = MockOpenAIService.return_value
        mock_whatsapp_instance = MockWhatsappService.return_value

        processor = MessageProcessor()
        message_data = {'text': {'body': 'Just a regular message.'}}
        from_number = 'whatsapp:+1234567890'

        processor.process_whatsapp_message(message_data, from_number)

        mock_openai_instance.analyze_link.assert_not_called()
        mock_whatsapp_instance.send_message.assert_called_once_with(
            from_number,
            'Por favor, envie um link para que eu possa verificar se é um golpe.'
        )

    def test_extract_link_with_http(self):
        text = 'Please visit http://example.com for details.'
        processor = MessageProcessor()
        link = processor._extract_link(text)
        self.assertEqual(link, 'http://example.com')

    def test_extract_link_with_https(self):
        text = 'Secure link: https://securewebsite.org/page?id=123'
        processor = MessageProcessor()
        link = processor._extract_link(text)
        self.assertEqual(link, 'https://securewebsite.org/page?id=123')

    def test_extract_link_with_multiple_links(self):
        text = 'First: http://link1.com, Second: https://link2.org'
        processor = MessageProcessor()
        link = processor._extract_link(text)
        # The current implementation extracts the first link
        self.assertEqual(link, 'http://link1.com')

    def test_extract_link_without_link(self):
        text = 'No link here, just text.'
        processor = MessageProcessor()
        link = processor._extract_link(text)
        self.assertIsNone(link)

import requests

from scam_detector.services.whatsapp_service import WhatsappService

class WhatsappServiceTest(TestCase):

    @patch('scam_detector.services.whatsapp_service.os.environ.get')
    def test_initialization_success(self, mock_getenv):
        mock_getenv.side_effect = ['fake_token', 'fake_phone_id']
        service = WhatsappService()
        self.assertEqual(service.access_token, 'fake_token')
        self.assertEqual(service.phone_number_id, 'fake_phone_id')
        self.assertEqual(service.api_url, 'https://graph.facebook.com/v19.0/fake_phone_id/messages')
        mock_getenv.assert_any_call('WHATSAPP_ACCESS_TOKEN')
        mock_getenv.assert_any_call('WHATSAPP_PHONE_NUMBER_ID')

    @patch('scam_detector.services.whatsapp_service.os.environ.get', return_value=None)
    def test_initialization_raises_error_if_token_missing(self, mock_getenv):
         mock_getenv.side_effect = [None, 'fake_phone_id']
         with self.assertRaises(ValueError) as cm:
            WhatsappService()
         self.assertIn('WHATSAPP_ACCESS_TOKEN ou WHATSAPP_PHONE_NUMBER_ID não configurados', str(cm.exception))

    @patch('scam_detector.services.whatsapp_service.os.environ.get')
    def test_initialization_raises_error_if_phone_id_missing(self, mock_getenv):
         mock_getenv.side_effect = ['fake_token', None]
         with self.assertRaises(ValueError) as cm:
            WhatsappService()
         self.assertIn('WHATSAPP_ACCESS_TOKEN ou WHATSAPP_PHONE_NUMBER_ID não configurados', str(cm.exception))

    @patch('scam_detector.services.whatsapp_service.requests.post')
    @patch('scam_detector.services.whatsapp_service.os.environ.get')
    def test_send_message_success(self, mock_getenv, mock_post):
        mock_getenv.side_effect = ['fake_token', 'fake_phone_id']
        mock_response = MagicMock()
        mock_response.raise_for_status.return_value = None # Simulate success
        mock_response.json.return_value = {'status': 'sent'}
        mock_post.return_value = mock_response

        service = WhatsappService()
        to_number = 'whatsapp:+0987654321'
        body = 'Test message body.'

        service.send_message(to_number, body)

        expected_url = 'https://graph.facebook.com/v19.0/fake_phone_id/messages'
        expected_headers = {
            'Authorization': 'Bearer fake_token',
            'Content-Type': 'application/json'
        }
        expected_payload = {
            'messaging_product': 'whatsapp',
            'to': to_number,
            'type': 'text',
            'text': {'body': body}
        }

        mock_post.assert_called_once_with(
            expected_url,
            headers=expected_headers,
            json=expected_payload
        )
        mock_response.raise_for_status.assert_called_once()

    @patch('scam_detector.services.whatsapp_service.requests.post')
    @patch('scam_detector.services.whatsapp_service.os.environ.get')
    def test_send_message_handles_request_exception(self, mock_getenv, mock_post):
        mock_getenv.side_effect = ['fake_token', 'fake_phone_id']
        mock_post.side_effect = requests.exceptions.RequestException('Network Error')

        service = WhatsappService()
        to_number = 'whatsapp:+0987654321'
        body = 'Test message body.'

        # We expect a print statement for the error, but the function should not raise
        with patch('builtins.print') as mock_print:
             service.send_message(to_number, body)
             mock_print.assert_any_call('Erro ao enviar mensagem para o WhatsApp: Network Error')

        expected_url = 'https://graph.facebook.com/v19.0/fake_phone_id/messages'
        expected_headers = {
            'Authorization': 'Bearer fake_token',
            'Content-Type': 'application/json'
        }
        expected_payload = {
            'messaging_product': 'whatsapp',
            'to': to_number,
            'type': 'text',
            'text': {'body': body}
        }

        mock_post.assert_called_once_with(
            expected_url,
            headers=expected_headers,
            json=expected_payload
        )

    @patch('scam_detector.services.whatsapp_service.requests.post')
    @patch('scam_detector.services.whatsapp_service.os.environ.get')
    def test_send_message_handles_http_error(self, mock_getenv, mock_post):
        mock_getenv.side_effect = ['fake_token', 'fake_phone_id']
        mock_response = MagicMock()
        mock_response.raise_for_status.side_effect = requests.exceptions.HTTPError('HTTP Error 400')
        mock_post.return_value = mock_response

        service = WhatsappService()
        to_number = 'whatsapp:+0987654321'
        body = 'Test message body.'

         # We expect a print statement for the error, but the function should not raise
        with patch('builtins.print') as mock_print:
             service.send_message(to_number, body)
             mock_print.assert_any_call('Erro ao enviar mensagem para o WhatsApp: HTTP Error 400')

        expected_url = 'https://graph.facebook.com/v19.0/fake_phone_id/messages'
        expected_headers = {
            'Authorization': 'Bearer fake_token',
            'Content-Type': 'application/json'
        }
        expected_payload = {
            'messaging_product': 'whatsapp',
            'to': to_number,
            'type': 'text',
            'text': {'body': body}
        }

        mock_post.assert_called_once_with(
            expected_url,
            headers=expected_headers,
            json=expected_payload
        )
        mock_response.raise_for_status.assert_called_once() 