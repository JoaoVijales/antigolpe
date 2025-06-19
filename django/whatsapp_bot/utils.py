import os
from django.conf import settings
from cryptography.fernet import Fernet
import hashlib
import re # Para normalizar o número
import random
from .settings import FERNET_KEY

# TODO: Gerar uma chave Fernet segura e armazenar em settings.py
# Exemplo: Fernet.generate_key().decode()
# A chave deve ser mantida em segredo e não versionada.

def get_fernet_key():
    key = getattr(settings, 'FERNET_KEY', None)
    if key is None:
        raise ValueError("FERNET_KEY não configurado nas configurações do Django.")
    # A chave Fernet deve ser bytes
    if isinstance(key, str):
        return key.encode()
    return key

def encrypt_phone_number(phone_number):
    key = get_fernet_key()
    f = Fernet(key)
    encrypted_data = f.encrypt(phone_number.encode())
    return encrypted_data

def decrypt_phone_number(encrypted_data):
    key = get_fernet_key()
    f = Fernet(key)
    decrypted_data = f.decrypt(encrypted_data).decode()
    return decrypted_data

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

# funçao para encirptar usando a chave fernet
def encrypt_data(data):
    key = FERNET_KEY
    f = Fernet(key)
    encrypted_data = f.encrypt(data.encode())
    return encrypted_data

# funçao para desencriptar usando a chave fernet
def decrypt_data(encrypted_data):
    key = FERNET_KEY
    f = Fernet(key)
    
    if isinstance(encrypted_data, str):
        encrypted_data = encrypted_data.encode()
    elif not isinstance(encrypted_data, bytes):
        raise TypeError("Encrypted data deve ser str ou bytes")

    try:
        return f.decrypt(encrypted_data).decode()
    except Exception as e:
        return f"[Erro ao descriptografar: {str(e)}]"
