// services/backendService.ts

import { ApiService } from './apiService';

export interface AuthResponse {
  success: boolean;
  user: {
    id: string;
    email: string | null;
    displayName: string | null;
    phoneNumber: string | null;
  };
  error?: string;
}

export interface ProfileResponse {
  success: boolean;
  displayName: string;
  phoneNumber: string;
  error?: string;
}

class BackendService {
  private backendUrl: string;

  constructor() {
    this.backendUrl =  'https://app.eciladabot.com.br';
    this.getCsrfToken();
  }

  async getCsrfToken(): Promise<string> {
    const response = await ApiService.apiFetch(`${this.backendUrl}/auth/login/fast/`, {
      method: 'GET',
    });
    return response as string;
  }

  async login(idToken: string): Promise<AuthResponse> {
    const response = await ApiService.apiFetch(`${this.backendUrl}/auth/login/`, {
      method: 'POST',
      body: JSON.stringify({ firebaseToken:idToken }),
    });
    return response as AuthResponse;
  }

  async loginWithGoogle(idToken: string): Promise<AuthResponse> {
    const response = await ApiService.apiFetch(`${this.backendUrl}/auth/login/google/`, {
      method: 'POST',
      body: JSON.stringify({ firebaseToken: idToken }),
    });
    return response as AuthResponse;
  }

    async fastLogin(): Promise<AuthResponse> {
        const response = await ApiService.apiFetch(`${this.backendUrl}/auth/login/fast/`, {
        method: 'POST',
        });
        return response as AuthResponse;
  }

  async register(idToken: string): Promise<AuthResponse> {
    const response = await ApiService.apiFetch(`${this.backendUrl}/auth/register/`, {
      method: 'POST',
      body: JSON.stringify({ firebaseToken: idToken }),
    });
    return response as AuthResponse;
  }

  async updatePhone(phoneNumber: string): Promise<ProfileResponse> {
    const response = await ApiService.apiFetch(`${this.backendUrl}/auth/phone`, {
      method: 'POST',
      body: JSON.stringify({ phoneNumber }),
    });
    return response as ProfileResponse;
  }

  async verifyPhone(code: string): Promise<ProfileResponse> {
    const response = await ApiService.apiFetch(`${this.backendUrl}/auth/verify-phone`, {
      method: 'POST',
      body: JSON.stringify({ code }),
    });
    return response as ProfileResponse;
  }

  async updateProfile(data: { displayName: string; phoneNumber: string }): Promise<ProfileResponse> {
    const response = await ApiService.apiFetch(`${this.backendUrl}/auth/profile`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    return response as ProfileResponse;
  }

  async update_telegram_id(telegram_id: string): Promise<ProfileResponse> {
    const response = await ApiService.apiFetch(`${this.backendUrl}/auth/telegram/update/`, {
      method: 'POST',
      body: JSON.stringify({ telegramChatId: telegram_id }),
    });
    return response as ProfileResponse;
  }
}

export const backendService = new BackendService();

// TODO: Considerar refatorar para funções em vez de classe estática, comum em services em JS/TS modernos