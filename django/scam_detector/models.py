from django.db import models

# Create your models here.

class AppSetting(models.Model):
    key = models.CharField(max_length=100, unique=True)
    value = models.TextField()

    def __str__(self):
        return self.key

    class Meta:
        verbose_name = 'Configuração do Aplicativo'
        verbose_name_plural = 'Configurações do Aplicativo'

class PromptTemplate(models.Model):
    name = models.CharField(max_length=255, unique=True, help_text="Nome interno para identificar o prompt.")
    template = models.TextField(help_text="O texto do prompt. Use {link} e {language} onde o link e language devem ser inseridos.")
    is_active = models.BooleanField(default=False, help_text="Marque este prompt como o atualmente ativo para análise.")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = 'Template de Prompt'
        verbose_name_plural = 'Templates de Prompts'
        ordering = ['name']


class WhatsAppSetting(models.Model):
    key = models.CharField(max_length=100, blank=True, null=True)
    value = models.CharField(max_length=100, blank=True, null=True)
    long_value = models.TextField("Valor longo",blank=True, null=True)

    def __str__(self):
        return self.key

    class Meta:
        verbose_name = 'Configuração do WhatsApp'
        verbose_name_plural = 'Configurações do WhatsApp'
