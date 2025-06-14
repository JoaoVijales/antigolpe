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
    this.backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3000/api';
  }

  async login(idToken: string): Promise<AuthResponse> {
    const response = await ApiService.apiFetch(`${this.backendUrl}/auth/login`, {
      method: 'POST',
      body: JSON.stringify({ idToken }),
    });
    return response as AuthResponse;
  }

  async loginWithGoogle(idToken: string): Promise<AuthResponse> {
    const response = await ApiService.apiFetch(`${this.backendUrl}/auth/google`, {
      method: 'POST',
      body: JSON.stringify({ idToken }),
    });
    return response as AuthResponse;
  }

  async register(idToken: string): Promise<AuthResponse> {
    const response = await ApiService.apiFetch(`${this.backendUrl}/auth/register`, {
      method: 'POST',
      body: JSON.stringify({ idToken }),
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
}

export const backendService = new BackendService();

// TODO: Considerar refatorar para funções em vez de classe estática, comum em services em JS/TS modernos