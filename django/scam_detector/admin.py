from django.contrib import admin
from .models import AppSetting, PromptTemplate # Importe AppSetting e PromptTemplate
from whatsapp_bot.models import UserProfile, Plan, Searchs # Importe UserProfile e Plan
from whatsapp_bot.utils import decrypt_data

# Register your models here.
admin.site.register(AppSetting) # Registre o modelo AppSetting

@admin.register(PromptTemplate) # Use o decorador para registrar
class PromptTemplateAdmin(admin.ModelAdmin):
    list_display = ('name', 'is_active', 'created_at', 'updated_at')
    list_filter = ('is_active',)
    search_fields = ('name', 'template')
    actions = ['mark_as_active']

    def save_model(self, request, obj, form, change):
        # Se este prompt está sendo marcado como ativo, desative os outros
        if obj.is_active:
            PromptTemplate.objects.filter(is_active=True).exclude(pk=obj.pk).update(is_active=False)
        super().save_model(request, obj, form, change)

    def mark_as_active(self, request, queryset):
        # Desative todos os prompts existentes
        PromptTemplate.objects.all().update(is_active=False)
        # Ative os prompts selecionados (neste caso, esperamos selecionar apenas um)
        queryset.update(is_active=True)

    mark_as_active.short_description = "Marcar template(s) selecionado(s) como ativo(s)"

class SeachInline(admin.TabularInline):
    model = Searchs
    extra = 0
    readonly_fields = ('limit', 'searchs')

# Registrar o modelo UserProfile com campos específicos para exibição
@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ('firebase_uid', 'type_user', 'plan','get_email')
    list_filter = ('type_user', 'plan') 
    search_fields = ('firebase_uid', 'phone_number_hash')
    inlines = [SeachInline]

    def get_email(self, obj):
        if obj.email_encrypted:
            return decrypt_data(obj.email_encrypted)
        return '-'
    
    get_email.short_description = 'Email'

@admin.register(Plan)
class Plan(admin.ModelAdmin):
    list_display = ('name', 'search_limit')
    list_filter = ('name',)
    search_fields = ('name',)
