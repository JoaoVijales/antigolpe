from datetime import datetime
from django.db.models.signals import pre_save
from django.dispatch import receiver
from whatsapp_bot.models import UserProfile
from .models import Searchs

@receiver(pre_save, sender=UserProfile)
def create_search_on_plan_change(sender, instance, **kwargs):
    if not instance.pk:
        return  # Novo usuário, não precisa agir

    try:
        old_user = UserProfile.objects.get(pk=instance.pk)
    except UserProfile.DoesNotExist:
        return

    # Só cria nova Search se o plano tiver mudado
    if old_user.plan != instance.plan:
        Searchs.objects.create(
            user=instance,
            month= datetime.now().month,
            limit=instance.plan.search_limit,
            searchs=0
        )
