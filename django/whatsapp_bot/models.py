from django.db import models

class Plan(models.Model):
    name = models.CharField(max_length=100)
    search_limit = models.IntegerField()
    price_id = models.CharField(max_length=100, default='')
    
    def __str__(self):
        return self.name

class UserProfile(models.Model):
    # UID do Firebase para vincular ao usuário autenticado
    firebase_uid = models.CharField(max_length=128, unique=True)
    email_encrypted = models.BinaryField(null=True, blank=True)
    type_user = models.CharField(
        max_length=10, 
        choices=[('admin', 'Admin'), ('user', 'User'), ('guest', 'Guest')],
        blank=False,
        null=False
        )
    phone_encrypted = models.BinaryField(null=True, blank=True)
    # Campo para armazenar o número de telefone criptografado (mantido para descriptografia)
    encrypted_phone_number = models.BinaryField(null=True, blank=True) # Permitir Null/Blank caso o hash seja a prioridade inicial
    # Campo para armazenar o hash do número de telefone (para busca rápida)
    phone_number_hash = models.CharField(max_length=64, unique=True, db_index=True) # SHA-256 gera 64 caracteres hex
    plan =  models.ForeignKey(Plan, null=False, blank=False, on_delete=models.PROTECT)
    stripe_customer_id = models.CharField(null=True, blank=True)
    telegram_chat_id = models.CharField(null=True, blank=True, max_length=100, unique=True, default='')
    
    def __str__(self):
        return self.firebase_uid

class Searchs(models.Model):
    user = models.ForeignKey(UserProfile, on_delete=models.CASCADE)
    limit = models.IntegerField( null=False, blank=False)
    month = models.IntegerField( null=False, blank=False)
    searchs = models.IntegerField( null=False, blank=False)
    
    def __str__(self):
        return f"Search ID: {self.pk}"
    
class CodeAssert(models.Model):
    code = models.CharField(max_length=6)
    user = models.ForeignKey(UserProfile, on_delete=models.CASCADE)
    created_at_day = models.IntegerField()
    created_at_month = models.IntegerField()
    status = models.BooleanField(default=False)
    
    def __str__(self):
        return f"Code ID: {self.pk}"
    
class User_Error(models.Model):
    user = models.ForeignKey(UserProfile, on_delete=models.CASCADE)
    error = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"User Error ID: {self.pk}"


