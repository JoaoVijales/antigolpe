import pytest
import json
from django.test import TestCase, Client
from django.urls import reverse
from django.contrib.auth.models import User
from rest_framework.test import APIClient
from rest_framework import status

from whatsapp_bot.models import UserProfile, Plan, Searchs
from scam_detector.models import AppSetting

# =============================================================================
# TESTES DE AUTENTICAÇÃO
# =============================================================================

class TestAuthenticationAPI:
    """Testes para APIs de autenticação"""
    
    def test_user_registration_success(self, client):
        """Teste de registro de usuário bem-sucedido"""
        url = reverse('register')  # Ajuste conforme suas URLs
        
        data = {
            'firebase_uid': 'test_uid_123',
            'user_name': 'Test User',
            'email': 'test@example.com',
            'phone_number': '+5511999999999'
        }
        
        response = client.post(url, data, format='json')
        
        assert response.status_code == status.HTTP_201_CREATED
        assert UserProfile.objects.filter(firebase_uid='test_uid_123').exists()
    
    def test_user_registration_duplicate_firebase_uid(self, client, user_profile):
        """Teste de registro com firebase_uid duplicado"""
        url = reverse('register')
        
        data = {
            'firebase_uid': user_profile.firebase_uid,
            'user_name': 'Another User',
            'email': 'another@example.com',
            'phone_number': '+5511888888888'
        }
        
        response = client.post(url, data, format='json')
        
        assert response.status_code == status.HTTP_400_BAD_REQUEST
    
    def test_user_login_success(self, client, user_profile):
        """Teste de login bem-sucedido"""
        url = reverse('login')
        
        data = {
            'firebase_uid': user_profile.firebase_uid
        }
        
        response = client.post(url, data, format='json')
        
        assert response.status_code == status.HTTP_200_OK
        assert 'token' in response.data
    
    def test_user_login_invalid_uid(self, client):
        """Teste de login com UID inválido"""
        url = reverse('login')
        
        data = {
            'firebase_uid': 'invalid_uid'
        }
        
        response = client.post(url, data, format='json')
        
        assert response.status_code == status.HTTP_401_UNAUTHORIZED
    
    def test_user_logout_success(self, client, user_profile):
        """Teste de logout bem-sucedido"""
        url = reverse('logout')
        
        # Primeiro faz login
        login_data = {'firebase_uid': user_profile.firebase_uid}
        login_response = client.post(reverse('login'), login_data, format='json')
        token = login_response.data['token']
        
        # Faz logout
        client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        response = client.post(url)
        
        assert response.status_code == status.HTTP_200_OK
    
    def test_session_verification(self, client, user_profile):
        """Teste de verificação de sessão"""
        url = reverse('verify_session')
        
        # Primeiro faz login
        login_data = {'firebase_uid': user_profile.firebase_uid}
        login_response = client.post(reverse('login'), login_data, format='json')
        token = login_response.data['token']
        
        # Verifica sessão
        client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        response = client.get(url)
        
        assert response.status_code == status.HTTP_200_OK
        assert response.data['user_id'] == user_profile.id

# =============================================================================
# TESTES DE GERENCIAMENTO DE USUÁRIO
# =============================================================================

class TestUserManagementAPI:
    """Testes para APIs de gerenciamento de usuário"""
    
    def test_get_user_profile(self, client, user_profile):
        """Teste de busca de perfil de usuário"""
        url = reverse('user_profile', kwargs={'user_id': user_profile.id})
        
        # Autentica o usuário
        login_data = {'firebase_uid': user_profile.firebase_uid}
        login_response = client.post(reverse('login'), login_data, format='json')
        token = login_response.data['token']
        
        client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        response = client.get(url)
        
        assert response.status_code == status.HTTP_200_OK
        assert response.data['user_name'] == user_profile.user_name
        assert response.data['email'] == user_profile.email
    
    def test_update_user_profile(self, client, user_profile):
        """Teste de atualização de perfil"""
        url = reverse('user_profile', kwargs={'user_id': user_profile.id})
        
        # Autentica o usuário
        login_data = {'firebase_uid': user_profile.firebase_uid}
        login_response = client.post(reverse('login'), login_data, format='json')
        token = login_response.data['token']
        
        client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        
        update_data = {
            'user_name': 'Updated User Name',
            'language': 'en'
        }
        
        response = client.patch(url, update_data, format='json')
        
        assert response.status_code == status.HTTP_200_OK
        assert response.data['user_name'] == 'Updated User Name'
        assert response.data['language'] == 'en'
    
    def test_delete_user_profile(self, client, user_profile):
        """Teste de exclusão de perfil"""
        url = reverse('user_profile', kwargs={'user_id': user_profile.id})
        
        # Autentica o usuário
        login_data = {'firebase_uid': user_profile.firebase_uid}
        login_response = client.post(reverse('login'), login_data, format='json')
        token = login_response.data['token']
        
        client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        response = client.delete(url)
        
        assert response.status_code == status.HTTP_204_NO_CONTENT
        assert not UserProfile.objects.filter(id=user_profile.id).exists()
    
    def test_validate_user_data(self, client, user_profile):
        """Teste de validação de dados de usuário"""
        url = reverse('validate_user_data')
        
        # Autentica o usuário
        login_data = {'firebase_uid': user_profile.firebase_uid}
        login_response = client.post(reverse('login'), login_data, format='json')
        token = login_response.data['token']
        
        client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        
        # Teste com dados válidos
        valid_data = {
            'email': 'valid@example.com',
            'phone_number': '+5511999999999'
        }
        
        response = client.post(url, valid_data, format='json')
        assert response.status_code == status.HTTP_200_OK
        
        # Teste com dados inválidos
        invalid_data = {
            'email': 'invalid_email',
            'phone_number': 'invalid_phone'
        }
        
        response = client.post(url, invalid_data, format='json')
        assert response.status_code == status.HTTP_400_BAD_REQUEST

# =============================================================================
# TESTES DE PAGAMENTOS
# =============================================================================

class TestPaymentAPI:
    """Testes para APIs de pagamento"""
    
    def test_create_checkout_session(self, client, user_profile, plan):
        """Teste de criação de sessão de checkout"""
        url = reverse('create_checkout_session')
        
        # Autentica o usuário
        login_data = {'firebase_uid': user_profile.firebase_uid}
        login_response = client.post(reverse('login'), login_data, format='json')
        token = login_response.data['token']
        
        client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        
        data = {
            'price_id': plan.price_id,
            'success_url': 'https://example.com/success',
            'cancel_url': 'https://example.com/cancel'
        }
        
        response = client.post(url, data, format='json')
        
        assert response.status_code == status.HTTP_200_OK
        assert 'session_id' in response.data
    
    def test_cancel_subscription(self, client, user_profile):
        """Teste de cancelamento de assinatura"""
        url = reverse('cancel_subscription')
        
        # Configura usuário com assinatura
        user_profile.stripe_subscription_id = 'sub_test123'
        user_profile.save()
        
        # Autentica o usuário
        login_data = {'firebase_uid': user_profile.firebase_uid}
        login_response = client.post(reverse('login'), login_data, format='json')
        token = login_response.data['token']
        
        client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        response = client.post(url)
        
        assert response.status_code == status.HTTP_200_OK
    
    def test_upgrade_plan(self, client, user_profile, plan):
        """Teste de upgrade de plano"""
        url = reverse('upgrade_plan')
        
        # Autentica o usuário
        login_data = {'firebase_uid': user_profile.firebase_uid}
        login_response = client.post(reverse('login'), login_data, format='json')
        token = login_response.data['token']
        
        client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        
        data = {
            'new_plan_id': plan.id
        }
        
        response = client.post(url, data, format='json')
        
        assert response.status_code == status.HTTP_200_OK
    
    def test_payment_history(self, client, user_profile):
        """Teste de histórico de pagamentos"""
        url = reverse('payment_history')
        
        # Autentica o usuário
        login_data = {'firebase_uid': user_profile.firebase_uid}
        login_response = client.post(reverse('login'), login_data, format='json')
        token = login_response.data['token']
        
        client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        response = client.get(url)
        
        assert response.status_code == status.HTTP_200_OK
        assert 'payments' in response.data

# =============================================================================
# TESTES DE MIDDLEWARE DE AUTENTICAÇÃO
# =============================================================================

class TestAuthenticationMiddleware:
    """Testes para middleware de autenticação"""
    
    def test_protected_endpoint_with_valid_token(self, client, user_profile):
        """Teste de endpoint protegido com token válido"""
        url = reverse('protected_endpoint')
        
        # Autentica o usuário
        login_data = {'firebase_uid': user_profile.firebase_uid}
        login_response = client.post(reverse('login'), login_data, format='json')
        token = login_response.data['token']
        
        client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        response = client.get(url)
        
        assert response.status_code == status.HTTP_200_OK
    
    def test_protected_endpoint_without_token(self, client):
        """Teste de endpoint protegido sem token"""
        url = reverse('protected_endpoint')
        
        response = client.get(url)
        
        assert response.status_code == status.HTTP_401_UNAUTHORIZED
    
    def test_protected_endpoint_with_invalid_token(self, client):
        """Teste de endpoint protegido com token inválido"""
        url = reverse('protected_endpoint')
        
        client.credentials(HTTP_AUTHORIZATION='Bearer invalid_token')
        response = client.get(url)
        
        assert response.status_code == status.HTTP_401_UNAUTHORIZED
    
    def test_public_endpoint_without_token(self, client):
        """Teste de endpoint público sem token"""
        url = reverse('public_endpoint')
        
        response = client.get(url)
        
        assert response.status_code == status.HTTP_200_OK

# =============================================================================
# TESTES DE VALIDAÇÃO DE ENTRADA
# =============================================================================

class TestInputValidation:
    """Testes de validação de entrada"""
    
    def test_email_validation(self, client):
        """Teste de validação de email"""
        url = reverse('validate_email')
        
        # Email válido
        valid_email = {'email': 'test@example.com'}
        response = client.post(url, valid_email, format='json')
        assert response.status_code == status.HTTP_200_OK
        
        # Email inválido
        invalid_email = {'email': 'invalid_email'}
        response = client.post(url, invalid_email, format='json')
        assert response.status_code == status.HTTP_400_BAD_REQUEST
    
    def test_phone_validation(self, client):
        """Teste de validação de telefone"""
        url = reverse('validate_phone')
        
        # Telefone válido
        valid_phone = {'phone_number': '+5511999999999'}
        response = client.post(url, valid_phone, format='json')
        assert response.status_code == status.HTTP_200_OK
        
        # Telefone inválido
        invalid_phone = {'phone_number': 'invalid_phone'}
        response = client.post(url, invalid_phone, format='json')
        assert response.status_code == status.HTTP_400_BAD_REQUEST
    
    def test_url_validation(self, client):
        """Teste de validação de URL"""
        url = reverse('validate_url')
        
        # URL válida
        valid_url = {'url': 'https://example.com'}
        response = client.post(url, valid_url, format='json')
        assert response.status_code == status.HTTP_200_OK
        
        # URL inválida
        invalid_url = {'url': 'not_a_url'}
        response = client.post(url, invalid_url, format='json')
        assert response.status_code == status.HTTP_400_BAD_REQUEST

# =============================================================================
# TESTES DE PERFORMANCE
# =============================================================================

class TestAPIPerformance:
    """Testes de performance das APIs"""
    
    @pytest.mark.slow
    def test_user_profile_creation_performance(self, client):
        """Teste de performance na criação de perfis"""
        url = reverse('register')
        
        import time
        start_time = time.time()
        
        for i in range(10):
            data = {
                'firebase_uid': f'perf_test_uid_{i}',
                'user_name': f'Performance User {i}',
                'email': f'perf{i}@example.com',
                'phone_number': f'+551199999999{i}'
            }
            response = client.post(url, data, format='json')
            assert response.status_code == status.HTTP_201_CREATED
        
        end_time = time.time()
        execution_time = end_time - start_time
        
        # Deve criar 10 perfis em menos de 5 segundos
        assert execution_time < 5.0
    
    @pytest.mark.slow
    def test_concurrent_user_requests(self, client):
        """Teste de requisições concorrentes"""
        import threading
        import time
        
        results = []
        
        def make_request():
            url = reverse('public_endpoint')
            start_time = time.time()
            response = client.get(url)
            end_time = time.time()
            results.append({
                'status_code': response.status_code,
                'time': end_time - start_time
            })
        
        threads = []
        for i in range(5):
            thread = threading.Thread(target=make_request)
            threads.append(thread)
            thread.start()
        
        for thread in threads:
            thread.join()
        
        # Todas as requisições devem ser bem-sucedidas
        for result in results:
            assert result['status_code'] == status.HTTP_200_OK
            assert result['time'] < 1.0  # Menos de 1 segundo cada 