import json
import pytest
from unittest.mock import patch, MagicMock
from django.urls import reverse
from django.conf import settings
import os




@pytest.fixture
def client(db, client):  # fixture do pytest-django para client de teste
    return client

@patch('stripe.Webhook.construct_event')
def test_checkout_session_completed_custom_payload(mock_construct_event, client):
    custom_payload = {
        "id": "evt_custom_001",
        "object": "event",
        "type": "checkout.session.completed",
        "data": {
            "object": {
                "client_reference_id": client_reference_id,
                "customer_details": {"email": email},
                "customer": "cus_custom_001",
                "payment_intent": "pi_custom_001"
            }
        }
    }
    mock_construct_event.return_value = custom_payload

    response = client.post(
        '/stripe/webhook/',
        data=json.dumps(custom_payload),
        content_type='application/json',
        HTTP_STRIPE_SIGNATURE='fake-signature'
    )

    assert response.status_code == 200
    assert response.json() == {'message': 'Stripe customer ID associado com sucesso'}

@patch('stripe.Webhook.construct_event')
@patch('whatsapp_bot.views.UserProfileService')
@patch('whatsapp_bot.views.PlanService.get_plan_by_price_id')
def test_subscription_created_custom_payload(mock_get_plan, mock_user_service, mock_construct_event, client):
    custom_payload = {
        "id": "evt_custom_002",
        "object": "event",
        "type": "customer.subscription.created",
        "data": {
            "object": {
                "customer": "cus_custom_001",
                "items": {
                    "data": [
                        {"price": {"id": id_price}}
                    ]
                },
                "id": "sub_custom_001"
            }
        }
    }

    mock_construct_event.return_value = custom_payload

    mock_plan = MagicMock()
    mock_get_plan.return_value = mock_plan

    mock_user = MagicMock()
    mock_user_service.return_value.get_user_by_stripe_id.return_value = mock_user
    mock_user_service.return_value.update_user_plan.return_value = None

    response = client.post(
        '/stripe/webhook/',
        data=json.dumps(custom_payload),
        content_type='application/json',
        HTTP_STRIPE_SIGNATURE='fake-signature'
    )

    assert response.status_code == 200
    assert response.json() == {'message': 'Assinatura criada com sucesso'}

@patch('stripe.Webhook.construct_event')
@patch('whatsapp_bot.views.UserProfileService')
@patch('whatsapp_bot.views.PlanService.get_plan_by_price_id')
def test_subscription_updated_custom_payload(mock_get_plan, mock_user_service, mock_construct_event, client):
    custom_payload = {
        "id": "evt_custom_003",
        "object": "event",
        "type": "customer.subscription.updated",
        "data": {
            "object": {
                "customer": "cus_custom_001",
                "items": {
                    "data": [
                        {"price": {"id": id_price_2}}
                    ]
                },
                "id": "sub_custom_002"
            }
        }
    }
    mock_construct_event.return_value = custom_payload
    mock_plan = MagicMock()
    mock_get_plan.return_value = mock_plan
    mock_user = MagicMock()
    mock_user_service.return_value.get_user_by_stripe_id.return_value = mock_user
    mock_user_service.return_value.update_user_plan.return_value = None
    response = client.post(
        '/stripe/webhook/',
        data=json.dumps(custom_payload),
        content_type='application/json',
        HTTP_STRIPE_SIGNATURE='fake-signature'
    )
    assert response.status_code == 200
    assert response.json() == {'message': 'Assinatura atualizada'}

@patch('stripe.Webhook.construct_event')
@patch('whatsapp_bot.views.UserProfileService')
@patch('whatsapp_bot.views.PlanService.get_plan_by_name')
def test_subscription_deleted_custom_payload(mock_get_plan, mock_user_service, mock_construct_event, client):
    custom_payload = {
        "id": "evt_custom_004",
        "object": "event",
        "type": "customer.subscription.deleted",
        "data": {
            "object": {
                "customer": "cus_custom_004",
                "id": "sub_custom_003"
            }
        }
    }
    mock_construct_event.return_value = custom_payload
    mock_plan = MagicMock()
    mock_get_plan.return_value = mock_plan
    mock_user = MagicMock()
    mock_user_service.return_value.get_user_by_stripe_id.return_value = mock_user
    mock_user_service.return_value.update_user_plan.return_value = None
    response = client.post(
        '/stripe/webhook/',
        data=json.dumps(custom_payload),
        content_type='application/json',
        HTTP_STRIPE_SIGNATURE='fake-signature'
    )
    assert response.status_code == 200
    assert response.json() == {'message': 'Plano revertido para gratuito'}

@patch('stripe.Webhook.construct_event')
@patch('whatsapp_bot.views.UserProfileService')
@patch('whatsapp_bot.views.PlanService.get_plan_by_price_id')
def test_invoice_paid_custom_payload(mock_get_plan, mock_user_service, mock_construct_event, client):
    custom_payload = {
        "id": "evt_custom_005",
        "object": "event",
        "type": "invoice.paid",
        "data": {
            "object": {
                "customer": "cus_custom_001",
                "lines": {"data": [{"price": {"id": "price_custom_003"}}]},
                "subscription": "sub_custom_004"
            }
        }
    }
    mock_construct_event.return_value = custom_payload
    mock_plan = MagicMock()
    mock_get_plan.return_value = mock_plan
    mock_user = MagicMock()
    mock_user_service.return_value.get_user_by_stripe_id.return_value = mock_user
    mock_user_service.return_value.update_user_plan.return_value = None
    response = client.post(
        '/stripe/webhook/',
        data=json.dumps(custom_payload),
        content_type='application/json',
        HTTP_STRIPE_SIGNATURE='fake-signature'
    )
    assert response.status_code == 200
    assert response.json() == {'message': 'Plano renovado com sucesso'}

@patch('stripe.Webhook.construct_event')
@patch('whatsapp_bot.views.UserProfileService')
@patch('whatsapp_bot.views.PlanService.get_plan_by_name')
def test_invoice_payment_failed_custom_payload(mock_get_plan, mock_user_service, mock_construct_event, client):
    custom_payload = {
        "id": "evt_custom_006",
        "object": "event",
        "type": "invoice.payment_failed",
        "data": {
            "object": {
                "customer": "cus_custom_006",
                "subscription": "sub_custom_005"
            }
        }
    }
    mock_construct_event.return_value = custom_payload
    mock_plan = MagicMock()
    mock_get_plan.return_value = mock_plan
    mock_user = MagicMock()
    mock_user_service.return_value.get_user_by_stripe_id.return_value = mock_user
    mock_user_service.return_value.update_user_plan.return_value = None
    response = client.post(
        '/stripe/webhook/',
        data=json.dumps(custom_payload),
        content_type='application/json',
        HTTP_STRIPE_SIGNATURE='fake-signature'
    )
    assert response.status_code == 200
    assert response.json() == {'message': 'Plano rebaixado por falha de pagamento'}

@patch('stripe.Webhook.construct_event')
@patch('whatsapp_bot.views.UserProfileService')
@patch('whatsapp_bot.views.PlanService.get_plan_by_price_id')
def test_subscription_created_user_not_found(mock_get_plan, mock_user_service, mock_construct_event, client):
    custom_payload = {
        "id": "evt_custom_007",
        "object": "event",
        "type": "customer.subscription.created",
        "data": {
            "object": {
                "customer": "cus_custom_007",
                "items": {"data": [{"price": {"id": "price_custom_004"}}]},
                "id": "sub_custom_006"
            }
        }
    }
    mock_construct_event.return_value = custom_payload
    mock_plan = MagicMock()
    mock_get_plan.return_value = mock_plan
    mock_user_service.return_value.get_user_by_stripe_id.return_value = None
    response = client.post(
        '/stripe/webhook/',
        data=json.dumps(custom_payload),
        content_type='application/json',
        HTTP_STRIPE_SIGNATURE='fake-signature'
    )
    assert response.status_code == 200
    assert 'error' in response.json()

# Testes para create_checkout_session
@patch('stripe.checkout.Session.create')
@patch('whatsapp_bot.views.PlanService.get_plan_by_name')
@patch('whatsapp_bot.views.FirebaseService.verify_session_cookie')
def test_create_checkout_session_success(mock_verify_cookie, mock_get_plan, mock_stripe_create, client):
    mock_verify_cookie.return_value = {'uid': 'user123', 'email': 'user@email.com'}
    mock_plan = MagicMock()
    mock_plan.price_id = 'price_123'
    mock_get_plan.return_value = mock_plan
    mock_stripe_create.return_value = MagicMock(url='https://stripe.com/session/123')
    client.cookies['session'] = 'fake-session-cookie'
    data = {'plan': 'Pro'}
    response = client.post(
        '/checkout/',
        data=json.dumps(data),
        content_type='application/json',
    )
    assert response.status_code == 200
    assert 'url' in response.json()

@patch('whatsapp_bot.views.FirebaseService.verify_session_cookie')
def test_create_checkout_session_unauthenticated(mock_verify_cookie, client):
    mock_verify_cookie.side_effect = Exception('Invalid session')
    client.cookies['session'] = 'invalid-session-cookie'
    data = {'plan': 'Pro'}
    response = client.post(
        '/checkout/',
        data=json.dumps(data),
        content_type='application/json',
    )
    assert response.status_code == 401
    assert 'error' in response.json()

@patch('whatsapp_bot.views.FirebaseService.verify_session_cookie')
@patch('whatsapp_bot.views.PlanService.get_plan_by_name')
def test_create_checkout_session_invalid_plan(mock_get_plan, mock_verify_cookie, client):
    mock_verify_cookie.return_value = {'uid': 'user123', 'email': 'user@email.com'}
    mock_get_plan.return_value = None
    client.cookies['session'] = 'fake-session-cookie'
    data = {'plan': 'PlanoInexistente'}
    response = client.post(
        '/checkout/',
        data=json.dumps(data),
        content_type='application/json',
    )
    assert response.status_code == 400
    assert 'error' in response.json()
