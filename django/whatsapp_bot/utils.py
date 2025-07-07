from datetime import time
import os
from django.conf import settings
from cryptography.fernet import Fernet
import hashlib
import re # Para normalizar o número
import random
from .settings import FERNET_KEY, ACCESS_TOKEN, PIXEL_ID
import base64
import requests

# TODO: Gerar uma chave Fernet segura e armazenar em settings.py
# Exemplo: Fernet.generate_key().decode()
# A chave deve ser mantida em segredo e não versionada.


def hash_email(email):
    """Calcula o hash SHA-256 do e-mail normalizado (lowercase, sem espaços extras)."""
    if not email:
        email = ''
    normalized_email = email.strip().lower()
    hashed_email = hashlib.sha256(normalized_email.encode()).hexdigest()
    return hashed_email

def normalize_phone_number(phone_number):
    """Remove caracteres não numéricos do número de telefone."""
    return re.sub(r'\D', '', phone_number)

def hash_phone_number(phone_number):
    """Calcula o hash SHA-256 de um número de telefone normalizado."""
    normalized_number = normalize_phone_number(phone_number)
    # Codificar para bytes antes de hashear
    hashed_number = hashlib.sha256(normalized_number.encode()).hexdigest()
    return hashed_number 

def format_phone_number(from_number):
    """Formata o dependendo do país"""
    e164_from_number = from_number # Inicia com o número original
    padrao_pais_ddd = r"55\d{2}" # Regex para '55' seguido por dois dígitos
    match_pais_ddd = re.search(padrao_pais_ddd, from_number)
    if match_pais_ddd:
        # Se o padrão '55' + DDD for encontrado no início do número
        # Isso pressupõe que o número começa com o código do país + DDD
        codigo_pais_ddd = match_pais_ddd.group(0) # Ex: '5548'
        # O restante do número após o DDD
        numero_restante = from_number[match_pais_ddd.end():] # Ex: '88699159'

        # Constrói o novo número com o '9' adicionado após o DDD
        e164_from_number = f"+{codigo_pais_ddd}9{numero_restante}"
        print(f"Número formatado com '9' e prefixo '+ ': {e164_from_number}")
        return e164_from_number
    else:
        # Se o padrão '55' + DDD não for encontrado no início,
        # apenas adiciona o prefixo '+' como fallback.
        e164_from_number = f"+{from_number.lstrip('+')}" # Remove '+' se já existir e adiciona de novo
        print(f"Padrão '55DD' não encontrado no início. Número formatado com prefixo '+ ': {e164_from_number}")
        return e164_from_number

def generate_code_assert() -> str:
    return str(random.randint(100000, 999999))



def get_fernet_key():
    key = getattr(settings, 'FERNET_KEY', None)
    if key is None:
        raise ValueError("FERNET_KEY não configurado nas configurações do Django.")
    if isinstance(key, str):
        return key.encode()
    return key
    
def encrypt_data(data):
    key = get_fernet_key()
    f = Fernet(key)
    encrypted_data = f.encrypt(data.encode())
    return encrypted_data


def decrypt_data(encrypted_data):
    key = get_fernet_key()
    f = Fernet(key)

    if isinstance(encrypted_data, memoryview):
        encrypted_data = encrypted_data.tobytes()
    
    if isinstance(encrypted_data, str):
        try:
            encrypted_data = base64.b64decode(encrypted_data)
        except Exception:
            encrypted_data = encrypted_data.encode()
    elif not isinstance(encrypted_data, bytes):
        raise TypeError(f"Encrypted data deve ser str ou bytes, mas recebeu {type(encrypted_data)}")
    
    return f.decrypt(encrypted_data).decode()



import hashlib, hmac

def is_valid_telegram_data(data: dict) -> bool:
    """
    Verifica se os dados recebidos do Telegram são autênticos.

    Args:
        data (dict): Dados recebidos do Telegram, incluindo o campo 'hash'.
        bot_token (str): Token do bot do Telegram.

    Returns:
        bool: True se os dados forem válidos, False caso contrário.
    """

    bot_token = settings.TELEGRAM_ACCESS_TOKEN
    # Extraia e remova o hash dos dados
    received_hash = data.get('hash')
    if not received_hash:
        return False

    # Crie a string canônica dos dados
    data_check_array = [
        f"{k}={data[k]}"
        for k in sorted(data)
        if k != 'hash'
    ]
    data_check_string = '\n'.join(data_check_array)

    # Gere o segredo com SHA256(bot_token)
    secret_key = hashlib.sha256(bot_token.encode()).digest()

    # Calcule o HMAC SHA256
    calculated_hash = hmac.new(
        secret_key,
        data_check_string.encode(),
        hashlib.sha256
    ).hexdigest()

    # Compare com o hash recebido
    return calculated_hash == received_hash



API_URL_PIXEL = f'https://graph.facebook.com/v19.0/{PIXEL_ID}/events?access_token={ACCESS_TOKEN}'

def send_purchase_event(plan_name, fbp, fbclid, ip=None, user_agent=None, valor=7.0):
    if not ACCESS_TOKEN:
        raise ValueError("ACCESS_TOKEN não definido.")

    payload = {
        "data": [
            {
                "event_name": "Purchase",
                "event_time": int(time.time()),
                "action_source": "website",
                "custom_data": {
                    "content_name": plan_name,
                    "currency": "BRL",
                    "value": valor
                },
                "user_data": {
                    "fbp": fbp,
                    "external_id": fbclid
                }
            }
        ],
        "access_token": ACCESS_TOKEN
    }

    if ip:
        payload["data"][0]["user_data"]["client_ip_address"] = ip
    if user_agent:
        payload["data"][0]["user_data"]["client_user_agent"] = user_agent

    try:
        response = requests.post(API_URL_PIXEL, json=payload)
        response.raise_for_status()
        print(f"[Meta Purchase] {response.status_code} - {response.text}")
    except requests.RequestException as e:
        print(f"[Meta Purchase Error] {e}")