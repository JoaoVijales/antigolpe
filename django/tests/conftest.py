import pytest
from django.conf import settings
from factory import Faker
from factory.django import DjangoModelFactory
from scam_detector.models import AppSetting, PromptTemplate
from whatsapp_bot.models import UserProfile, Plan, Searchs, CodeAssert, User_Error

# Configuração do pytest
pytest_plugins = ['pytest_django']

# Configuração para cobertura de código
def pytest_configure(config):
    config.addinivalue_line(
        "markers", "slow: marks tests as slow (deselect with '-m \"not slow\"')"
    )
    config.addinivalue_line(
        "markers", "integration: marks tests as integration tests"
    )
    config.addinivalue_line(
        "markers", "unit: marks tests as unit tests"
    )

# Factories para criar dados de teste
class AppSettingFactory(DjangoModelFactory):
    class Meta:
        model = AppSetting
    
    key = Faker('word')
    value = Faker('text', max_nb_chars=200)

class PromptTemplateFactory(DjangoModelFactory):
    class Meta:
        model = PromptTemplate
    
    name = Faker('word')
    template = Faker('text', max_nb_chars=500)
    is_active = Faker('boolean')

class PlanFactory(DjangoModelFactory):
    class Meta:
        model = Plan
    
    name = Faker('word')
    price_id = Faker('uuid4')
    price = Faker('pydecimal', left_digits=3, right_digits=2, positive=True)
    currency = 'BRL'
    search_limit = Faker('random_int', min=10, max=1000)

class UserProfileFactory(DjangoModelFactory):
    class Meta:
        model = UserProfile
    
    firebase_uid = Faker('uuid4')
    user_name = Faker('name')
    email = Faker('email')
    phone_number = Faker('phone_number')
    user_type = 'user'
    language = 'pt'
    plan = None  # Será definido nos testes específicos

class SearchsFactory(DjangoModelFactory):
    class Meta:
        model = Searchs
    
    user = None  # Será definido nos testes específicos
    search_query = Faker('url')
    result = Faker('text', max_nb_chars=1000)

class CodeAssertFactory(DjangoModelFactory):
    class Meta:
        model = CodeAssert
    
    user = None  # Será definido nos testes específicos
    code = Faker('random_int', min=100000, max=999999)
    expires_at = Faker('future_datetime', end_date='+30d')

class UserErrorFactory(DjangoModelFactory):
    class Meta:
        model = User_Error
    
    user = None  # Será definido nos testes específicos
    error_message = Faker('text', max_nb_chars=500)
    error_type = Faker('word')

# Fixtures globais
@pytest.fixture
def app_setting():
    """Fixture para criar um AppSetting de teste"""
    return AppSettingFactory()

@pytest.fixture
def prompt_template():
    """Fixture para criar um PromptTemplate de teste"""
    return PromptTemplateFactory()

@pytest.fixture
def plan():
    """Fixture para criar um Plan de teste"""
    return PlanFactory()

@pytest.fixture
def user_profile(plan):
    """Fixture para criar um UserProfile de teste com plano"""
    return UserProfileFactory(plan=plan)

@pytest.fixture
def search_record(user_profile):
    """Fixture para criar um Searchs de teste"""
    return SearchsFactory(user=user_profile)

@pytest.fixture
def code_assert(user_profile):
    """Fixture para criar um CodeAssert de teste"""
    return CodeAssertFactory(user=user_profile)

@pytest.fixture
def user_error(user_profile):
    """Fixture para criar um User_Error de teste"""
    return UserErrorFactory(user=user_profile)

# Configurações de teste
@pytest.fixture(autouse=True)
def enable_db_access_for_all_tests(db):
    """Habilita acesso ao banco para todos os testes"""
    pass

@pytest.fixture
def mock_openai_api(mocker):
    """Mock para a API do OpenAI"""
    return mocker.patch('scam_detector.services.openai_service.OpenAI')

@pytest.fixture
def mock_telegram_api(mocker):
    """Mock para a API do Telegram"""
    return mocker.patch('scam_detector.services.telegram_service.Bot')

@pytest.fixture
def mock_stripe_api(mocker):
    """Mock para a API do Stripe"""
    return mocker.patch('stripe')

@pytest.fixture
def mock_firebase_auth(mocker):
    """Mock para autenticação Firebase"""
    return mocker.patch('firebase_admin.auth') 