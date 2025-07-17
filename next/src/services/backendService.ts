// services/backendService.ts

import { ApiService } from './apiService';

export interface AuthResponse {
    success: boolean;
    user: {
        id: string;
        email: string;
        displayName?: string | null;
        phoneNumber?: string | null;
        limit: number | null;
        usedLimit: number | null;
        plan: string | null;
        TelegramConect?: boolean | null;
        WhatsAppConnect?: boolean | null;
    };
    error?: string;
    menssage?: string;
}

export interface ProfileResponse {
    success: boolean;
    displayName: string;
    phoneNumber: string;
    error?: string;
    TelegramConect?: boolean;
    WhatsAppConnect?: boolean | null;
}

export interface createCheckoutResponse {
    url: string
}

export interface TelegramUser {
  id: number;               // chat_id do usuário
  first_name: string;       // nome
  last_name?: string;       // sobrenome (opcional)
  username?: string;        // @username (opcional)
  photo_url?: string;       // URL da foto de perfil (opcional)
  auth_date: number;        // timestamp unix da autenticação
  hash: string;             // hash para validar autenticidade
}

class BackendService {
    private backendUrl: string; constructor() {
        this.backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://app.eciladabot.com.br';
        
    }
    async getCsrfToken(): Promise<void> {
        
        await ApiService.apiFetch(`${this.backendUrl}/auth/csrf/`, {
            method: 'GET',
        });
    }
    async login(idToken: string): Promise<AuthResponse> {
        await this.getCsrfToken();
        const response = await ApiService.apiFetch(`${this.backendUrl}/auth/login/`, {
            method: 'POST',
            body: JSON.stringify({ firebaseToken: idToken }),
        });
        return response as AuthResponse;
    }

    async loginWithGoogle(idToken: string): Promise<AuthResponse> {
        await this.getCsrfToken();
        const response = await ApiService.apiFetch(`${this.backendUrl}/auth/login/google/`, {
            method: 'POST',
            body: JSON.stringify({ firebaseToken: idToken }),
        }) as AuthResponse;
        //console.log(`Resposta do loginWithGoogle: ${response.user || response.error}`);
        return response;
    }

    async fastLogin(): Promise<AuthResponse> {
        await this.getCsrfToken();
        const response = await ApiService.apiFetch(`${this.backendUrl}/auth/login/fast/`, {
            method: 'POST',
        }) as AuthResponse;
        //console.log(`Resposta do fastLogin: ${response.user || response.error}`);
        return response
    }

    async register(idToken: string): Promise<AuthResponse> {
        await this.getCsrfToken();
        const response = await ApiService.apiFetch(`${this.backendUrl}/auth/register/`, {
            method: 'POST',
            body: JSON.stringify({ firebaseToken: idToken }),
        });
        return response as AuthResponse;
    }

    async logout(): Promise<AuthResponse> {
        await this.getCsrfToken();
        const response = await ApiService.apiFetch(`${this.backendUrl}/auth/logout/`, {
            method: 'POST',
        });
        return response as AuthResponse;
    }

    async updateUserName(userName:string): Promise<ProfileResponse> {
        await this.getCsrfToken();
        const response = await ApiService.apiFetch(`${this.backendUrl}/user/name/update/`, {
            method: 'POST',
            body:JSON.stringify({displayName: userName})
        })

        return response as ProfileResponse
    }

    async updateTelegramChatId(telegramUser: TelegramUser): Promise<ProfileResponse> {
        await this.getCsrfToken();
        //console.log('[updateTelegramChatId] Enviando para backend:', telegramUser);
        const response = await ApiService.apiFetch(`${this.backendUrl}/telegram/update/`, {
            method: 'POST',
            body:JSON.stringify({userTelegram: telegramUser})
        })
        //console.log('[updateTelegramChatId] Resposta recebida:', response);
        return response as ProfileResponse
    }

    async updatePhone(phoneNumber: string): Promise<ProfileResponse> {
        await this.getCsrfToken();
        const response = await ApiService.apiFetch(`${this.backendUrl}/auth/phone/`, {
            method: 'POST',
            body: JSON.stringify({ phoneNumber: phoneNumber }),
        });
        return response as ProfileResponse;
    }

    async verifyPhone(code: string): Promise<ProfileResponse> {
        await this.getCsrfToken();
        const response = await ApiService.apiFetch(`${this.backendUrl}/auth/verify-phone`, {
            method: 'POST',
            body: JSON.stringify({ code }),
        });
        return response as ProfileResponse;
    }

    async updateProfile(data: { displayName: string; phoneNumber: string }): Promise<ProfileResponse> {
        await this.getCsrfToken();
        const response = await ApiService.apiFetch(`${this.backendUrl}/auth/profile`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
        return response as ProfileResponse;
    }

    async createCheckoutSession(plan:string, coin:string, fbp:string | undefined, fbclid:string | undefined): Promise<createCheckoutResponse> {
        await this.getCsrfToken();
        const response = await ApiService.apiFetch(`${this.backendUrl}/checkout/`, {
            method: 'POST',
            body: JSON.stringify({
                plan: plan,
                coin: coin,
                fbp: fbp,
                fbclid: fbclid
            }),
        });
        return response as createCheckoutResponse;
    }

}

export const backendService = new BackendService();

// TODO: Considerar refatorar para funções em vez de classe estática, comum em services em JS/TS modernos