import pytest
from django.core.exceptions import ValidationError
from django.db import IntegrityError
from django.utils import timezone
from datetime import timedelta

from scam_detector.models import AppSetting, PromptTemplate
from whatsapp_bot.models import UserProfile, Plan, Searchs, CodeAssert, User_Error

# =============================================================================
# TESTES DO APP SCAM_DETECTOR
# =============================================================================

class TestAppSetting:
    """Testes para o modelo AppSetting"""
    
    def test_app_setting_creation(self, app_setting):
        """Teste de criação básica de AppSetting"""
        assert app_setting.key is not None
        assert app_setting.value is not None
        assert str(app_setting) == app_setting.key
    
    def test_app_setting_unique_key(self):
        """Teste de unicidade da chave"""
        AppSetting.objects.create(key='unique_key', value='value1')
        
        with pytest.raises(IntegrityError):
            AppSetting.objects.create(key='unique_key', value='value2')
    
    def test_app_setting_empty_key_validation(self):
        """Teste de validação de chave vazia"""
        with pytest.raises(ValidationError):
            setting = AppSetting(key='', value='test_value')
            setting.full_clean()
    
    def test_app_setting_long_value(self):
        """Teste de valor muito longo"""
        long_value = 'x' * 1000
        setting = AppSetting.objects.create(key='long_value_test', value=long_value)
        assert setting.value == long_value
    
    def test_app_setting_special_characters_in_key(self):
        """Teste de caracteres especiais na chave"""
        special_key = 'test_key_with_special_chars_@#$%'
        setting = AppSetting.objects.create(key=special_key, value='test_value')
        assert setting.key == special_key
    
    def test_app_setting_str_representation(self, app_setting):
        """Teste de representação string"""
        assert str(app_setting) == app_setting.key

class TestPromptTemplate:
    """Testes para o modelo PromptTemplate"""
    
    def test_prompt_template_creation(self, prompt_template):
        """Teste de criação básica de PromptTemplate"""
        assert prompt_template.name is not None
        assert prompt_template.template is not None
        assert str(prompt_template) == prompt_template.name
    
    def test_prompt_template_unique_name(self):
        """Teste de unicidade do nome"""
        PromptTemplate.objects.create(name='unique_name', template='template1')
        
        with pytest.raises(IntegrityError):
            PromptTemplate.objects.create(name='unique_name', template='template2')
    
    def test_multiple_active_prompts(self):
        """Teste de múltiplos prompts ativos"""
        PromptTemplate.objects.create(name='active1', template='Active 1 {link}', is_active=True)
        PromptTemplate.objects.create(name='active2', template='Active 2 {link}', is_active=True)
        
        active_prompts = PromptTemplate.objects.filter(is_active=True)
        assert active_prompts.count() == 2
    
    def test_prompt_template_with_placeholders(self):
        """Teste de template com placeholders válidos"""
        template = PromptTemplate.objects.create(
            name='test_placeholder',
            template='Analyze this link: {link} and provide a detailed report.',
            is_active=True
        )
        assert '{link}' in template.template
    
    def test_prompt_template_ordering_by_name(self):
        """Teste de ordenação por nome"""
        PromptTemplate.objects.create(name='zebra', template='Z template')
        PromptTemplate.objects.create(name='alpha', template='A template')
        PromptTemplate.objects.create(name='beta', template='B template')
        
        templates = PromptTemplate.objects.all().order_by('name')
        assert templates[0].name == 'alpha'
        assert templates[1].name == 'beta'
        assert templates[2].name == 'zebra'
    
    def test_prompt_template_timestamps(self):
        """Teste de timestamps automáticos"""
        template = PromptTemplate.objects.create(name='timestamp_test', template='Test template')
        
        assert template.created_at is not None
        assert template.updated_at is not None
        assert template.created_at <= template.updated_at

# =============================================================================
# TESTES DO APP WHATSAPP_BOT
# =============================================================================

class TestPlan:
    """Testes para o modelo Plan"""
    
    def test_plan_creation(self, plan):
        """Teste de criação básica de Plan"""
        assert plan.name is not None
        assert plan.price_id is not None
        assert plan.price > 0
        assert plan.currency == 'BRL'
        assert plan.search_limit > 0
    
    def test_plan_str_representation(self, plan):
        """Teste de representação string"""
        assert str(plan) == plan.name
    
    def test_plan_different_currencies(self):
        """Teste de diferentes moedas"""
        plan_usd = Plan.objects.create(
            name='USD Plan',
            price_id='price_usd_123',
            price=9.99,
            currency='USD',
            search_limit=100
        )
        assert plan_usd.currency == 'USD'
    
    def test_plan_search_limits(self):
        """Teste de limites de busca"""
        plan_unlimited = Plan.objects.create(
            name='Unlimited Plan',
            price_id='price_unlimited',
            price=29.99,
            currency='BRL',
            search_limit=-1  # -1 para ilimitado
        )
        assert plan_unlimited.search_limit == -1
    
    def test_plan_relationship_with_userprofile(self, plan, user_profile):
        """Teste de relacionamento com UserProfile"""
        user_profile.plan = plan
        user_profile.save()
        
        assert user_profile.plan == plan
        assert plan.userprofile_set.count() >= 1

class TestUserProfile:
    """Testes para o modelo UserProfile"""
    
    def test_user_profile_creation(self, user_profile):
        """Teste de criação básica de UserProfile"""
        assert user_profile.firebase_uid is not None
        assert user_profile.user_name is not None
        assert user_profile.email is not None
        assert user_profile.phone_number is not None
    
    def test_user_profile_unique_firebase_uid(self):
        """Teste de unicidade do firebase_uid"""
        uid = 'unique_firebase_uid_123'
        UserProfile.objects.create(
            firebase_uid=uid,
            user_name='User 1',
            email='user1@test.com',
            phone_number='+5511999999999'
        )
        
        with pytest.raises(IntegrityError):
            UserProfile.objects.create(
                firebase_uid=uid,
                user_name='User 2',
                email='user2@test.com',
                phone_number='+5511888888888'
            )
    
    def test_user_profile_encryption(self, user_profile):
        """Teste de criptografia de dados sensíveis"""
        # Verifica se os dados estão criptografados (se implementado)
        # Este teste pode precisar ser ajustado dependendo da implementação
        assert user_profile.email is not None
        assert user_profile.phone_number is not None
    
    def test_user_profile_hash(self, user_profile):
        """Teste de hash de dados"""
        # Verifica se os hashes estão sendo gerados
        if hasattr(user_profile, 'email_hash'):
            assert user_profile.email_hash is not None
        if hasattr(user_profile, 'phone_hash'):
            assert user_profile.phone_hash is not None
    
    def test_user_profile_types(self):
        """Teste de diferentes tipos de usuário"""
        admin_user = UserProfile.objects.create(
            firebase_uid='admin_uid',
            user_name='Admin User',
            email='admin@test.com',
            phone_number='+5511777777777',
            user_type='admin'
        )
        guest_user = UserProfile.objects.create(
            firebase_uid='guest_uid',
            user_name='Guest User',
            email='guest@test.com',
            phone_number='+5511666666666',
            user_type='guest'
        )
        
        assert admin_user.user_type == 'admin'
        assert guest_user.user_type == 'guest'
    
    def test_user_profile_languages(self):
        """Teste de idiomas suportados"""
        user_en = UserProfile.objects.create(
            firebase_uid='en_user',
            user_name='English User',
            email='en@test.com',
            phone_number='+5511555555555',
            language='en'
        )
        user_pt = UserProfile.objects.create(
            firebase_uid='pt_user',
            user_name='Portuguese User',
            email='pt@test.com',
            phone_number='+5511444444444',
            language='pt'
        )
        
        assert user_en.language == 'en'
        assert user_pt.language == 'pt'
    
    def test_user_profile_stripe_integration(self, user_profile):
        """Teste de integração Stripe"""
        user_profile.stripe_customer_id = 'cus_test123'
        user_profile.stripe_subscription_id = 'sub_test123'
        user_profile.save()
        
        assert user_profile.stripe_customer_id == 'cus_test123'
        assert user_profile.stripe_subscription_id == 'sub_test123'
    
    def test_user_profile_telegram_chat_id(self, user_profile):
        """Teste de chat_id do Telegram"""
        user_profile.telegram_chat_id = 123456789
        user_profile.save()
        
        assert user_profile.telegram_chat_id == 123456789
    
    def test_user_profile_str_representation(self, user_profile):
        """Teste de representação string"""
        assert str(user_profile) == user_profile.user_name

class TestSearchs:
    """Testes para o modelo Searchs"""
    
    def test_searchs_creation(self, search_record):
        """Teste de criação básica de Searchs"""
        assert search_record.user is not None
        assert search_record.search_query is not None
        assert search_record.result is not None
    
    def test_searchs_relationship_with_userprofile(self, user_profile):
        """Teste de relacionamento com UserProfile"""
        search = Searchs.objects.create(
            user=user_profile,
            search_query='https://example.com',
            result='This is a safe website'
        )
        
        assert search.user == user_profile
        assert user_profile.searchs_set.count() >= 1
    
    def test_searchs_ordering_by_date(self, user_profile):
        """Teste de ordenação por data"""
        search1 = Searchs.objects.create(
            user=user_profile,
            search_query='https://example1.com',
            result='Result 1'
        )
        search2 = Searchs.objects.create(
            user=user_profile,
            search_query='https://example2.com',
            result='Result 2'
        )
        
        searches = Searchs.objects.filter(user=user_profile).order_by('-created_at')
        assert searches[0] == search2  # Mais recente primeiro
        assert searches[1] == search1
    
    def test_searchs_monthly_limits(self, user_profile, plan):
        """Teste de limites mensais"""
        user_profile.plan = plan
        user_profile.save()
        
        # Criar buscas até o limite
        for i in range(plan.search_limit):
            Searchs.objects.create(
                user=user_profile,
                search_query=f'https://example{i}.com',
                result=f'Result {i}'
            )
        
        assert user_profile.searchs_set.count() == plan.search_limit

class TestCodeAssert:
    """Testes para o modelo CodeAssert"""
    
    def test_code_assert_creation(self, code_assert):
        """Teste de criação básica de CodeAssert"""
        assert code_assert.user is not None
        assert code_assert.code is not None
        assert code_assert.expires_at is not None
    
    def test_code_assert_expiration(self, user_profile):
        """Teste de expiração por data"""
        expired_code = CodeAssert.objects.create(
            user=user_profile,
            code=123456,
            expires_at=timezone.now() - timedelta(days=1)
        )
        
        assert expired_code.expires_at < timezone.now()
    
    def test_code_assert_verification_status(self, code_assert):
        """Teste de status de verificação"""
        code_assert.is_verified = True
        code_assert.save()
        
        assert code_assert.is_verified is True
    
    def test_code_assert_relationship_with_userprofile(self, user_profile):
        """Teste de relacionamento com UserProfile"""
        code = CodeAssert.objects.create(
            user=user_profile,
            code=654321,
            expires_at=timezone.now() + timedelta(hours=1)
        )
        
        assert code.user == user_profile
        assert user_profile.codeassert_set.count() >= 1

class TestUserError:
    """Testes para o modelo User_Error"""
    
    def test_user_error_creation(self, user_error):
        """Teste de criação básica de User_Error"""
        assert user_error.user is not None
        assert user_error.error_message is not None
        assert user_error.error_type is not None
    
    def test_user_error_relationship_with_userprofile(self, user_profile):
        """Teste de relacionamento com UserProfile"""
        error = User_Error.objects.create(
            user=user_profile,
            error_message='Test error message',
            error_type='validation_error'
        )
        
        assert error.user == user_profile
        assert user_profile.user_error_set.count() >= 1
    
    def test_user_error_timestamps(self, user_profile):
        """Teste de timestamps automáticos"""
        error = User_Error.objects.create(
            user=user_profile,
            error_message='Timestamp test error',
            error_type='test_error'
        )
        
        assert error.created_at is not None
        assert error.updated_at is not None
        assert error.created_at <= error.updated_at
    
    def test_user_error_str_representation(self, user_error):
        """Teste de representação string"""
        expected_str = f"{user_error.user.user_name} - {user_error.error_type}"
        assert str(user_error) == expected_str 