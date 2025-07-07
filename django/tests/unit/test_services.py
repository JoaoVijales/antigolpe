import pytest
from unittest.mock import Mock, patch, MagicMock
from django.test import TestCase
from django.core.exceptions import ValidationError
import responses

from scam_detector.services.openai_service import OpenAIService
from scam_detector.services.message_processor import MessageProcessor
from scam_detector.services.telegram_service import TelegramService
from whatsapp_bot.services import UserProfileService, PlanService
from whatsapp_bot.models import UserProfile, Plan, Searchs

# =============================================================================
# TESTES DOS SERVIÇOS DO SCAM_DETECTOR
# =============================================================================

class TestOpenAIService:
    """Testes para o OpenAIService"""
    
    def test_openai_service_initialization(self, mock_openai_api):
        """Teste de inicialização do serviço"""
        service = OpenAIService()
        assert service is not None
        mock_openai_api.assert_called_once()
    
    def test_openai_service_configuration(self, mock_openai_api):
        """Teste de configurações do serviço"""
        service = OpenAIService()
        
        # Verifica se as configurações estão sendo carregadas
        assert hasattr(service, 'client')
        assert hasattr(service, 'model')
    
    def test_analyze_link_success(self, mock_openai_api):
        """Teste de análise de link bem-sucedida"""
        # Mock da resposta da API
        mock_response = Mock()
        mock_response.choices = [Mock()]
        mock_response.choices[0].message.content = "Este link parece ser seguro."
        
        mock_client = Mock()
        mock_client.chat.completions.create.return_value = mock_response
        mock_openai_api.return_value = mock_client
        
        service = OpenAIService()
        result = service.analyze_link("https://example.com")
        
        assert result is not None
        assert "seguro" in result.lower()
        mock_client.chat.completions.create.assert_called_once()
    
    def test_analyze_link_with_custom_prompt(self, mock_openai_api):
        """Teste de análise com prompt personalizado"""
        mock_response = Mock()
        mock_response.choices = [Mock()]
        mock_response.choices[0].message.content = "Análise personalizada."
        
        mock_client = Mock()
        mock_client.chat.completions.create.return_value = mock_response
        mock_openai_api.return_value = mock_client
        
        service = OpenAIService()
        custom_prompt = "Analise este link e forneça detalhes sobre segurança: {link}"
        result = service.analyze_link("https://example.com", custom_prompt)
        
        assert result is not None
        mock_client.chat.completions.create.assert_called_once()
    
    def test_analyze_link_api_error(self, mock_openai_api):
        """Teste de erro na API"""
        mock_client = Mock()
        mock_client.chat.completions.create.side_effect = Exception("API Error")
        mock_openai_api.return_value = mock_client
        
        service = OpenAIService()
        
        with pytest.raises(Exception):
            service.analyze_link("https://example.com")
    
    def test_analyze_link_rate_limiting(self, mock_openai_api):
        """Teste de rate limiting"""
        mock_client = Mock()
        mock_client.chat.completions.create.side_effect = Exception("Rate limit exceeded")
        mock_openai_api.return_value = mock_client
        
        service = OpenAIService()
        
        with pytest.raises(Exception):
            service.analyze_link("https://example.com")
    
    def test_analyze_link_different_models(self, mock_openai_api):
        """Teste de diferentes modelos OpenAI"""
        mock_response = Mock()
        mock_response.choices = [Mock()]
        mock_response.choices[0].message.content = "Análise com modelo diferente."
        
        mock_client = Mock()
        mock_client.chat.completions.create.return_value = mock_response
        mock_openai_api.return_value = mock_client
        
        service = OpenAIService()
        service.model = "gpt-4"  # Mudando modelo
        
        result = service.analyze_link("https://example.com")
        assert result is not None
    
    def test_fallback_to_default_prompt(self, mock_openai_api):
        """Teste de fallback para prompt padrão"""
        mock_response = Mock()
        mock_response.choices = [Mock()]
        mock_response.choices[0].message.content = "Análise com prompt padrão."
        
        mock_client = Mock()
        mock_client.chat.completions.create.return_value = mock_response
        mock_openai_api.return_value = mock_client
        
        service = OpenAIService()
        
        # Teste com prompt inválido
        result = service.analyze_link("https://example.com", "")
        assert result is not None

class TestMessageProcessor:
    """Testes para o MessageProcessor"""
    
    def test_message_processor_initialization(self):
        """Teste de inicialização do processador"""
        processor = MessageProcessor()
        assert processor is not None
    
    def test_extract_links_from_message(self):
        """Teste de extração de links de mensagem"""
        processor = MessageProcessor()
        message = "Olha este link: https://example.com e também https://test.com"
        
        links = processor.extract_links(message)
        
        assert len(links) == 2
        assert "https://example.com" in links
        assert "https://test.com" in links
    
    def test_extract_links_no_links(self):
        """Teste de mensagem sem links"""
        processor = MessageProcessor()
        message = "Esta mensagem não tem links"
        
        links = processor.extract_links(message)
        
        assert len(links) == 0
    
    def test_extract_links_malformed_urls(self):
        """Teste de URLs malformadas"""
        processor = MessageProcessor()
        message = "Links malformados: http://, https://, ftp://invalid"
        
        links = processor.extract_links(message)
        
        # Deve filtrar URLs malformadas
        assert len(links) == 0
    
    def test_process_message_with_links(self, mock_openai_api):
        """Teste de processamento de mensagem com links"""
        # Mock da resposta da API
        mock_response = Mock()
        mock_response.choices = [Mock()]
        mock_response.choices[0].message.content = "Link seguro."
        
        mock_client = Mock()
        mock_client.chat.completions.create.return_value = mock_response
        mock_openai_api.return_value = mock_client
        
        processor = MessageProcessor()
        message = "Analise este link: https://example.com"
        
        result = processor.process_message(message)
        
        assert result is not None
        assert "seguro" in result.lower()
    
    def test_process_message_empty(self):
        """Teste de mensagem vazia"""
        processor = MessageProcessor()
        
        result = processor.process_message("")
        
        assert result is None or result == ""
    
    def test_process_message_telegram_format(self):
        """Teste de formato específico do Telegram"""
        processor = MessageProcessor()
        message = "📱 Olha este link: https://example.com 🔗"
        
        links = processor.extract_links(message)
        
        assert len(links) == 1
        assert "https://example.com" in links
    
    def test_rate_limiting_per_user(self, user_profile):
        """Teste de rate limiting por usuário"""
        processor = MessageProcessor()
        
        # Simula múltiplas requisições do mesmo usuário
        for i in range(5):
            result = processor.process_message(f"Link {i}: https://example{i}.com")
            # Aqui você implementaria a lógica de rate limiting
    
    def test_multiple_links_in_message(self, mock_openai_api):
        """Teste de múltiplos links na mensagem"""
        mock_response = Mock()
        mock_response.choices = [Mock()]
        mock_response.choices[0].message.content = "Análise de múltiplos links."
        
        mock_client = Mock()
        mock_client.chat.completions.create.return_value = mock_response
        mock_openai_api.return_value = mock_client
        
        processor = MessageProcessor()
        message = "Links: https://example1.com, https://example2.com, https://example3.com"
        
        result = processor.process_message(message)
        
        assert result is not None

class TestTelegramService:
    """Testes para o TelegramService"""
    
    def test_telegram_service_initialization(self, mock_telegram_api):
        """Teste de inicialização do serviço"""
        service = TelegramService()
        assert service is not None
        mock_telegram_api.assert_called_once()
    
    def test_send_message_success(self, mock_telegram_api):
        """Teste de envio de mensagem bem-sucedido"""
        mock_bot = Mock()
        mock_bot.send_message.return_value = Mock()
        mock_telegram_api.return_value = mock_bot
        
        service = TelegramService()
        result = service.send_message(123456789, "Teste de mensagem")
        
        assert result is not None
        mock_bot.send_message.assert_called_once_with(
            chat_id=123456789,
            text="Teste de mensagem"
        )
    
    def test_send_message_error(self, mock_telegram_api):
        """Teste de erro no envio de mensagem"""
        mock_bot = Mock()
        mock_bot.send_message.side_effect = Exception("Telegram API Error")
        mock_telegram_api.return_value = mock_bot
        
        service = TelegramService()
        
        with pytest.raises(Exception):
            service.send_message(123456789, "Teste de mensagem")
    
    def test_send_different_message_types(self, mock_telegram_api):
        """Teste de diferentes tipos de mensagem"""
        mock_bot = Mock()
        mock_bot.send_message.return_value = Mock()
        mock_telegram_api.return_value = mock_bot
        
        service = TelegramService()
        
        # Teste de mensagem de texto
        service.send_message(123456789, "Texto simples")
        
        # Teste de mensagem com formatação
        service.send_message(123456789, "**Texto em negrito**")
        
        # Teste de mensagem longa
        long_message = "x" * 1000
        service.send_message(123456789, long_message)
        
        assert mock_bot.send_message.call_count == 3
    
    def test_webhook_receiving(self, mock_telegram_api):
        """Teste de recebimento de webhook"""
        service = TelegramService()
        
        # Simula dados de webhook
        webhook_data = {
            "update_id": 123456789,
            "message": {
                "message_id": 1,
                "from": {"id": 987654321, "first_name": "Test User"},
                "chat": {"id": 987654321, "type": "private"},
                "date": 1234567890,
                "text": "https://example.com"
            }
        }
        
        # Aqui você implementaria o processamento do webhook
        assert webhook_data is not None

# =============================================================================
# TESTES DOS SERVIÇOS DO WHATSAPP_BOT
# =============================================================================

class TestUserProfileService:
    """Testes para o UserProfileService"""
    
    def test_create_user_profile(self, plan):
        """Teste de criação de perfil de usuário"""
        service = UserProfileService()
        
        profile_data = {
            'firebase_uid': 'test_uid_123',
            'user_name': 'Test User',
            'email': 'test@example.com',
            'phone_number': '+5511999999999',
            'plan': plan
        }
        
        profile = service.create_user_profile(**profile_data)
        
        assert profile is not None
        assert profile.firebase_uid == 'test_uid_123'
        assert profile.user_name == 'Test User'
        assert profile.email == 'test@example.com'
    
    def test_update_user_profile(self, user_profile):
        """Teste de atualização de perfil"""
        service = UserProfileService()
        
        updated_data = {
            'user_name': 'Updated User Name',
            'language': 'en'
        }
        
        updated_profile = service.update_user_profile(user_profile, **updated_data)
        
        assert updated_profile.user_name == 'Updated User Name'
        assert updated_profile.language == 'en'
    
    def test_get_user_by_firebase_uid(self, user_profile):
        """Teste de busca por firebase_uid"""
        service = UserProfileService()
        
        found_profile = service.get_user_by_firebase_uid(user_profile.firebase_uid)
        
        assert found_profile is not None
        assert found_profile.id == user_profile.id
    
    def test_get_user_by_stripe_customer_id(self, user_profile):
        """Teste de busca por stripe_customer_id"""
        user_profile.stripe_customer_id = 'cus_test123'
        user_profile.save()
        
        service = UserProfileService()
        found_profile = service.get_user_by_stripe_customer_id('cus_test123')
        
        assert found_profile is not None
        assert found_profile.id == user_profile.id
    
    def test_update_user_plan(self, user_profile, plan):
        """Teste de atualização de plano"""
        service = UserProfileService()
        
        updated_profile = service.update_user_plan(user_profile, plan)
        
        assert updated_profile.plan == plan
    
    def test_delete_user_profile(self, user_profile):
        """Teste de exclusão de perfil"""
        service = UserProfileService()
        
        profile_id = user_profile.id
        service.delete_user_profile(user_profile)
        
        # Verifica se o perfil foi deletado
        with pytest.raises(UserProfile.DoesNotExist):
            UserProfile.objects.get(id=profile_id)

class TestPlanService:
    """Testes para o PlanService"""
    
    def test_get_plan_by_name(self, plan):
        """Teste de busca por nome"""
        service = PlanService()
        
        found_plan = service.get_plan_by_name(plan.name)
        
        assert found_plan is not None
        assert found_plan.id == plan.id
    
    def test_get_plan_by_price_id(self, plan):
        """Teste de busca por price_id"""
        service = PlanService()
        
        found_plan = service.get_plan_by_price_id(plan.price_id)
        
        assert found_plan is not None
        assert found_plan.id == plan.id
    
    def test_create_plan(self):
        """Teste de criação de plano"""
        service = PlanService()
        
        plan_data = {
            'name': 'Test Plan',
            'price_id': 'price_test_123',
            'price': 19.99,
            'currency': 'BRL',
            'search_limit': 100
        }
        
        plan = service.create_plan(**plan_data)
        
        assert plan is not None
        assert plan.name == 'Test Plan'
        assert plan.price == 19.99
        assert plan.currency == 'BRL'
    
    def test_update_plan(self, plan):
        """Teste de atualização de plano"""
        service = PlanService()
        
        updated_data = {
            'price': 29.99,
            'search_limit': 200
        }
        
        updated_plan = service.update_plan(plan, **updated_data)
        
        assert updated_plan.price == 29.99
        assert updated_plan.search_limit == 200
    
    def test_get_all_plans(self, plan):
        """Teste de busca de todos os planos"""
        service = PlanService()
        
        plans = service.get_all_plans()
        
        assert len(plans) >= 1
        assert plan in plans
    
    def test_get_active_plans(self, plan):
        """Teste de busca de planos ativos"""
        service = PlanService()
        
        # Desativa o plano
        plan.is_active = False
        plan.save()
        
        active_plans = service.get_active_plans()
        
        # Como o plano foi desativado, não deve aparecer na lista
        assert plan not in active_plans

# =============================================================================
# TESTES DE INTEGRAÇÃO COM SERVIÇOS EXTERNOS
# =============================================================================

class TestExternalServiceIntegration:
    """Testes de integração com serviços externos"""
    
    @responses.activate
    def test_openai_integration_mocked(self):
        """Teste de integração OpenAI com mock"""
        # Mock da resposta da API OpenAI
        responses.add(
            responses.POST,
            "https://api.openai.com/v1/chat/completions",
            json={
                "choices": [{
                    "message": {
                        "content": "Este link é seguro."
                    }
                }]
            },
            status=200
        )
        
        service = OpenAIService()
        result = service.analyze_link("https://example.com")
        
        assert result is not None
        assert "seguro" in result.lower()
    
    @responses.activate
    def test_telegram_integration_mocked(self):
        """Teste de integração Telegram com mock"""
        # Mock da resposta da API Telegram
        responses.add(
            responses.POST,
            "https://api.telegram.org/botTOKEN/sendMessage",
            json={"ok": True, "result": {"message_id": 1}},
            status=200
        )
        
        service = TelegramService()
        result = service.send_message(123456789, "Teste")
        
        assert result is not None
    
    @responses.activate
    def test_stripe_integration_mocked(self):
        """Teste de integração Stripe com mock"""
        # Mock da resposta da API Stripe
        responses.add(
            responses.POST,
            "https://api.stripe.com/v1/customers",
            json={"id": "cus_test123", "email": "test@example.com"},
            status=200
        )
        
        # Aqui você implementaria o teste de integração Stripe
        assert True
    
    @responses.activate
    def test_firebase_integration_mocked(self):
        """Teste de integração Firebase com mock"""
        # Mock da resposta da API Firebase
        responses.add(
            responses.POST,
            "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword",
            json={"localId": "test_uid", "idToken": "test_token"},
            status=200
        )
        
        # Aqui você implementaria o teste de integração Firebase
        assert True 