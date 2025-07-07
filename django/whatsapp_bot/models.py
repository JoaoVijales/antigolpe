from django.db import models

class Plan(models.Model):
    name = models.CharField(max_length=100)
    search_limit = models.IntegerField()
    price_id = models.CharField(max_length=100, default='')
    price_id_real = models.CharField(max_length=100, default='')
    price_id_dolar = models.CharField(max_length=100, default='')
    
    def __str__(self):
        return self.name

class UserProfile(models.Model):
    firebase_uid = models.CharField(max_length=128, unique=True)
    email_encrypted = models.BinaryField(null=True, blank=True, unique=True,)
    # O hash do e-mail deve ser sempre gerado usando utils.hash_email
    email_hash = models.CharField(max_length=64, unique=True, db_index=True, null=True, blank=True,)
    type_user = models.CharField(
        max_length=10, 
        choices=[('admin', 'Admin'), ('user', 'User'), ('guest', 'Guest')],
        blank=False,
        null=False
        )
    phone_encrypted = models.BinaryField(null=True, blank=True, unique=True,)
    phone_number_hash = models.CharField(max_length=64, unique=True, db_index=True, null=True, blank=True,) 
    plan =  models.ForeignKey(Plan, null=False, blank=False, on_delete=models.PROTECT)
    stripe_customer_id = models.CharField(null=True, blank=True)
    stripe_subscription_id = models.CharField(null=True, blank=True)
    telegram_chat_id = models.CharField(null=True, blank=True, max_length=100, unique=True)
    language = models.CharField(
        max_length=2, 
        choices=[('pt', 'Português'), ('en', 'English'), ('es', 'Español')],
        default='pt',
        null=True, 
        blank=True
    )
    created_at = models.DateTimeField(auto_now_add=True)
    user_name = models.CharField(max_length=12, null=True, blank=True,)
    
    def __str__(self):
        return self.firebase_uid

class Searchs(models.Model):
    user = models.ForeignKey(UserProfile, on_delete=models.CASCADE, related_name='searchs')
    limit = models.IntegerField( null=False, blank=False)
    month = models.IntegerField( null=False, blank=False)
    searchs = models.IntegerField( null=False, blank=False)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"Search ID: {self.pk}"
    
    class Meta:
        ordering = ['-created_at']
    
class CodeAssert(models.Model):
    code = models.CharField(max_length=6)
    user = models.ForeignKey(UserProfile, on_delete=models.CASCADE)
    created_at_day = models.IntegerField()
    created_at_month = models.IntegerField()
    status = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"Code ID: {self.pk}"
    
    class Meta:
        ordering = ['-created_at']
    
class User_Error(models.Model):
    user = models.ForeignKey(UserProfile, on_delete=models.CASCADE)
    error = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"User Error ID: {self.pk}"


