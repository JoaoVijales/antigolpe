from .models import UserProfile, Plan, Searchs, CodeAssert, User_Error
from datetime import datetime
from firebase_admin import auth
from .utils import decrypt_data, encrypt_data, hash_phone_number, hash_email
import re
import logging


class FirebaseService():
    def __init__(self, token, uid_telegram=None):
        self.token = token
        self.uid_telegram = uid_telegram
        

    def verify_firebase_token(self):
        try:
            decoded_token = auth.verify_id_token(self.token)
            uid = decoded_token['uid']
            email = decoded_token['email']
            return [uid, email]
        
        except Exception as e:
            raise Exception(f"Erro ao verificar token: {e}")
        
    def create_cookie(self, expires_in):    
        session_cookie = auth.create_session_cookie(self.token, expires_in=expires_in)
        return session_cookie
    
    @staticmethod
    def verify_session_cookie(session_cookie):
        session_cookie = auth.verify_session_cookie(session_cookie)
        return session_cookie
    
    

    @staticmethod
    def create_custom_token(telegram_id: str):
    # Use telegram_id como UID único (ou prefixe com "tg_")
        uid = f"telegram:{telegram_id}"
        custom_token = auth.create_custom_token(uid)
        return custom_token, uid

        
        
class UserProfileService():
    def __init__(self, 
            uid=None, 
            email=None, 
            plan="Free", 
            phone_hash=None, 
            telegram_chat_id=None, 
            stripe_customer_id=None
        ):

        self.uid = uid
        self.email = email
        self.plan = plan
        self.phone_hash = phone_hash
        self.telegram_chat_id = telegram_chat_id
        self.stripe_customer_id = stripe_customer_id

    # def save_code_assert(self, code):
    #     code_assert = CodeAssert.objects.create(
    #         code=code,
    #         user=self.get_user_profile_by_uid(),
    #         created_at_day=datetime.now().day,
    #         created_at_month=datetime.now().month
    #     )
    #     code_assert.save()
    #     return code_assert
    

    def create_user_anonymous(self):
        Plans = PlanService()
        try:
            user = UserProfile.objects.create(
                firebase_uid= self.phone_hash,
                type_user='guest',
                plan=Plans.get_plan(self.plan),
                phone_number_hash=self.phone_hash,
            )
            user.save()
            searchs = Searchs.objects.create(
                limit=user.plan.search_limit,
                user=user,
                month=datetime.now().month,
                searchs=0
            )
            searchs.save()
            return user
        except Exception as e:
            raise Exception(f"Erro ao salvar no banco de dados o usuário: {e}")

    def create_user_checkout(self):
        Plans = PlanService()
        logger = logging.getLogger('myapp')
        # Validação de e-mail vazio
        if not self.email or self.email.strip() == "":
            logger.error("Tentativa de criar usuário com e-mail vazio.")
            raise Exception("E-mail não pode ser vazio ao criar usuário.")
        # Checagem por UID
        user = self.get_user_profile_by_uid()
        if user:
            logger.info(f"Usuário já existe para UID: {self.uid}")
            return user
        # Checagem por email_hash
        email_hash = hash_email(self.email)
        user_by_email_hash = UserProfile.objects.filter(email_hash=email_hash).first()
        if user_by_email_hash:
            logger.info(f"Usuário já existe para email_hash: {email_hash}")
            return user_by_email_hash
        try:
            logger.info(f"Criando usuário com UID: {self.uid}, email_hash: {email_hash}, email: {self.email}")
            user = UserProfile.objects.create(
                firebase_uid=self.uid,
                type_user='user',
                plan=Plans.get_plan(self.plan),
                email_encrypted=encrypt_data(self.email),
                email_hash=email_hash,
            )
            user.save()
            logger.info(f"Usuário criado: {user} (UID: {user.firebase_uid})")
            # Tente buscar o usuário logo após salvar
            user_check = UserProfile.objects.filter(firebase_uid=self.uid).first()
            if not user_check:
                logger.error(f"Usuário NÃO encontrado após criação! UID: {self.uid}")
            else:
                logger.info(f"Usuário encontrado após criação: {user_check}")
            searchs = Searchs.objects.create(
                limit=user.plan.search_limit,
                user=user,
                month=datetime.now().month,
                searchs=0
            )
            searchs.save()
            logger.info(f"Searchs criado para usuário UID: {user.firebase_uid}")
            return user
        except Exception as e:
            logger.error(f"Erro ao salvar no banco de dados o usuário: {e}")
            raise Exception(f"Erro ao salvar no banco de dados o usuário: {e}")
    
    def create_user_telegram(self):
        # user não possui telegram_chat_id
        user = self.get_user_profile_by_telegram_chat_id()
        if user:
            return user
        Plans = PlanService()
        try:
            user = UserProfile.objects.create(
                firebase_uid= self.telegram_chat_id,
                type_user='guest',
                plan=Plans.get_plan(self.plan),
                telegram_chat_id=self.telegram_chat_id,
            )
            user.save()
            searchs = Searchs.objects.create(
                limit=user.plan.search_limit,
                user=user,
                month=datetime.now().month,
                searchs=0
            )
            searchs.save()
            return user
        except Exception as e:
            raise Exception(f"Erro ao salvar no banco de dados o usuário: {e}")

    def update_user_plan(self, plan, stripe_subscription_id, user):   
        try:
            user.plan = plan
            user.stripe_subscription_id = stripe_subscription_id
            user.save()
            return user
        except Exception as e:
            raise Exception(f"Erro ao atualizar o plano do usuário: {e}")
        
    def update_user_stripe_customer_id(self):
        user = self.get_user_profile_by_uid()
        if not user:
            raise ValueError('Usuário não encontrado')

        existing = UserProfile.objects.filter(
            stripe_customer_id=self.stripe_customer_id
        ).exclude(pk=user.pk).first()

        if existing:
            # Já existe outro usuário com esse stripe_customer_id
            # Aqui você pode:
            # - Logar a tentativa
            # - Lançar uma exceção ou retornar um erro
            raise ValueError('stripe_customer_id já está associado a outro usuário')

        # Se passou na verificação, atualiza o campo
        user.stripe_customer_id = self.stripe_customer_id
        user.save()
        return user

    def update_user_profile_phone(self):
        user = self.get_user_profile_by_uid()
        if user:
            try:
                guest = self.get_user_profile_by_phone_hash()
                if guest:
                    UserProfile.objects.filter(phone_number_hash=self.phone_hash).delete()
                user.phone_number_hash = self.phone_hash
                user.save()
                logging.info('update_user_profile_phone: phone hash atualizado!')
                return user
            except Exception as e:
                return Exception(f'update_user_profile_phone Error: {e}')
        else:
            raise ValueError('update_user_profile_phone Error: Usuário não encontrado')
    
    def update_user_profile_telegram(self):
        try:
            user = self.get_user_profile_by_uid()
            user_anonymous = self.get_user_profile_by_telegram_chat_id()
            if user_anonymous:
                UserProfile.objects.filter(type_user='guest').filter(telegram_chat_id=self.telegram_chat_id).delete()
            user.telegram_chat_id = self.telegram_chat_id
            user.save()
            return user
        except Exception as e:
            raise Exception(f"Erro ao atualizar o telegram_chat_id do usuário: {e}")
        
    def update_user_email(self):
        user = self.get_user_profile_by_uid()
        if user:
            try:    
                email = encrypt_data(self.email)
                user.email_encrypted = email
                user.save()
            except Exception as e:
                raise Exception(f"Erro ao atualizar o email do usuário: {e}")
        else:
            return None
        
    def update_user_name(self, name):
        user =  self.get_user_profile_by_uid()
        if user:
            try:
                user.user_name = name
                user.save()
            except Exception as e:
                raise Exception(f"Erro ao atualizar o user_name do usuário: {e}")
        else:
            return None

    def update_user_language(self, language):
        """
        Atualiza o idioma do usuário baseado no telegram_chat_id
        """
        if self.telegram_chat_id:
            user = self.get_user_profile_by_telegram_chat_id()
        elif self.phone_hash:
            user = self.get_user_profile_by_phone_hash()
        
        if user:
            try:
                # Valida se o idioma é suportado
                valid_languages = ['pt', 'en', 'es']
                if language not in valid_languages:
                    raise ValueError(f'Idioma não suportado. Idiomas válidos: {valid_languages}')
                
                user.language = language
                user.save()
                return user
            except Exception as e:
                raise Exception(f"Erro ao atualizar o idioma do usuário: {e}")
        else:
            raise ValueError('Usuário não encontrado pelo telegram_chat_id')

    # def get_user_phone_by_uid(self):
    #     user = self.get_user_profile_by_uid()
    #     if user:
    #         phone_encrypted = user.phone_encrypted
    #         phone_decrypted = decrypt_data(phone_encrypted)
    #         return phone_decrypted
    #     else:
    #         return None
        
    def get_user_email(self):
        user = self.get_user_profile_by_uid()
        if user:
            email_encrypted = user.email_encrypted
            email_decrypted = decrypt_data(email_encrypted)
            return email_decrypted
        else:
            return None
        
    @staticmethod
    def get_user_by_email_hash(email_hash):
        user = UserProfile.objects.get(email_hash=email_hash)
        return user
        
    def get_user_telegram_chat_id(self):
        user = self.get_user_profile_by_uid()
        if user:
            telegram_chat_id = user.telegram_chat_id
            return telegram_chat_id
        else:
            raise Exception('usuario não encontrado')
    
    def get_user_by_stripe_id(self):
        user = UserProfile.objects.get(stripe_customer_id=self.stripe_customer_id)
        if user:
            return user
        else:
            return None
    
    def get_user_profile_by_telegram_chat_id(self):
        try:
            user = UserProfile.objects.get(telegram_chat_id=self.telegram_chat_id)
            return user
        except UserProfile.DoesNotExist:
            return False
    
    def get_user_searchs_by_uid(self):
        logger = logging.getLogger('myapp')
        user = self.get_user_profile_by_uid()
        if user:
            logger.info(f'get_user_searchs_by_uid - Buscando Searchs para user: {user.firebase_uid}')
            searchs = user.searchs.order_by('-created_at').first()
            if searchs:
                logger.info(f'get_user_searchs_by_uid - Searchs encontrado para user: {user.firebase_uid}, mês: {searchs.month}, limite: {searchs.limit}, usados: {searchs.searchs}')
                return searchs
            else:
                logger.info(f'get_user_searchs_by_uid - Nenhum Searchs encontrado para user: {user.firebase_uid}, criando novo.')
                try:
                    searchs = Searchs.objects.create(
                        limit=user.plan.search_limit,
                        user=user,
                        month=datetime.now().month,
                        searchs=0
                    )
                    searchs.save()
                    logger.info(f'get_user_searchs_by_uid - Novo Searchs criado para user: {user.firebase_uid}, mês: {searchs.month}, limite: {searchs.limit}')
                    return searchs
                except Exception as e:
                    logger.error(f'get_user_searchs_by_uid - Erro ao criar Searchs para user: {user.firebase_uid}: {e}')
                    return None
        else:
            logger.error('get_user_searchs_by_uid - Usuário não encontrado.')
            return None
        
    def verify_user_searchs_limit(self):
        if self.phone_hash:
            user = self.get_user_profile_by_phone_hash()
        if self.telegram_chat_id:
            user = self.get_user_profile_by_telegram_chat_id()
        if not user:
            raise ValueError('Usuário não encontrado')
             
        searchs = user.searchs.first()

        is_free = user.plan == PlanService.get_plan_by_name(name="Free")
        not_month_now = searchs.month != datetime.now().month
        if is_free and not_month_now:
            searchs = UserProfileService.update_user_limit(user=user)

        if searchs.searchs < searchs.limit:
            return True
        else:
            return False


    @staticmethod
    def update_user_searchs(user_profile: UserProfile):
        try:
            searchs = user_profile.searchs.first()
            searchs.searchs += 1
            searchs.save()
        except Exception as e:
            return Exception(f"Erro ao atualizar o número de buscas do usuário: {e}")

    @staticmethod
    def update_user_limit(user, plan):
        try:
            new = Searchs.objects.create(
                user=user,
                month= datetime.now().month,
                limit=plan.search_limit,
                searchs=0
            )
            new.save()
            return new
        except Exception as e:
             return Exception(f"Erro ao atualizar o limite de buscas do usuário: {e}")

    def get_user_profile_by_uid(self):
        try:
            return UserProfile.objects.get(firebase_uid=self.uid)
        except UserProfile.DoesNotExist:
            return False
    
    def get_user_profile_by_phone_hash(self):
        try:
            return UserProfile.objects.get(phone_number_hash=self.phone_hash)
        except UserProfile.DoesNotExist:
            return False
    
    def get_user_by_email(self):
        try:
            email_hash = hash_email(self.email)
            user = UserProfile.objects.get(email_hash=email_hash)
            if user:
                return user
            else:
                return None
        except UserProfile.DoesNotExist:
            return None
    
    def verify_user_phone_number(self, code) -> bool:
        code_assert = CodeAssert.objects.filter(created_at_day=datetime.now().day, created_at_month=datetime.now().month)
        if code_assert:
            if code_assert.status:
                if type(code) != str:
                    code = str(code)
                if code_assert.code == code:
                    code_assert.status = False
                    code_assert.save()
                    return True
                else:
                    return False
            else:
                return False
        else:
            return False
    
    def add_user_error(self, error: str):
        try:
            user_error = User_Error.objects.create(
                user=self.user,
                error=error
            )
            user_error.save()
            return user_error
        except Exception as e:
            raise Exception(f"Erro ao criar usuário: {e}")




# garante que os planos padrões estão criados (refatorar para usar o factory)
class PlanService():
    def __init__(self):
        self.names = ['Free', 'Basic', 'Pro', 'Ilimit']
        self.search_limit = [1, 10, 100]
        for name, search_limit in zip(self.names, self.search_limit):
            try :
                if Plan.objects.filter(name=name).exists():
                    continue
                Plan.objects.create(
                    name=name,
                    search_limit=search_limit
                )
            except Exception as e:
                raise Exception(f"Erro ao criar plano {name}: {e}")
            
    def get_plan(self, name):
        try:
            return Plan.objects.get(name=name)
        except Plan.DoesNotExist:
            return None
        
    @staticmethod
    def get_plan_by_price_id(price_id, user):
        try:
            if user.language == 'pt':
                return Plan.objects.get(price_id_real=price_id)
            elif user.language == 'en':
                return Plan.objects.get(price_id_dollar=price_id)
            else:
                raise ValueError("PlanService.get_plan_by_price_id: moeda não suportada")
        except Plan.DoesNotExist:
            return None

    @staticmethod
    def get_plan_by_name(name):
        try:
            return Plan.objects.get(name=name)
        except Plan.DoesNotExist:
            return None
