'use client';
import React, { createContext, useContext, useState, ReactNode, useCallback, useEffect } from 'react';
import { AuthResponse, backendService, ProfileResponse } from '@/services/backendService';

export interface AuthState {
    isAuthenticated: boolean;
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
    } | null;
    loading: boolean;
    error: string | null;
}



interface AuthContextType extends AuthState {
    fastLogin: () => Promise< AuthResponse| null>;
    login: (idToken: string) => Promise<AuthResponse | null>;
    loginWithGoogle: (idToken: string) => Promise<AuthResponse | null>;
    register: (idToken: string) => Promise<AuthResponse | null>;
    logout: () => void;
    updatePhone: (phoneNumber: string) => Promise<ProfileResponse | null>;
    verifyPhone: (code: string) => Promise<void>;
    updateProfile: (data: { displayName: string; phoneNumber: string }) => Promise<void>;
    updateUserName: (userName: string) => Promise<void>
    updateTelegramChatId: (telegramUser: TelegramUser) => Promise<void>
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

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [state, setState] = useState<AuthState>({
        isAuthenticated: false,
        user: null,
        loading: true,
        error: null,
    });

    const fastLogin = useCallback(async (): Promise<AuthResponse | null> => {
        if (document.cookie.split(';').some((item) => item.trim().startsWith('session'))) {
            try {
                setState(prev => ({ ...prev, loading: true, error: null }));
                const response = await backendService.fastLogin();
                setState({
                    isAuthenticated: true,
                    user: response.user,
                    loading: false,
                    error: null,
                });
                return response as AuthResponse
            } catch (error) {
                setState(prev => ({
                    ...prev,
                    loading: false,
                    error: error instanceof Error ? error.message : 'Erro ao fazer login',
                }));
                return null
            }
        } else {
            setState(prev => ({
                ...prev,
                loading: false,
                user: null,
                isAuthenticated: false,
                error: null,
            }));
        }
        return null;
    }, []);

    const login = useCallback(async (idToken: string): Promise<AuthResponse | null> => {
        try {
            setState(prev => ({ ...prev, loading: true, error: null }));
            const response = await backendService.login(idToken);
            const user = response.user;
            setState({
                isAuthenticated: true,
                user: user,
                loading: false,
                error: null,
            });
            return response;
        } catch (error) {
            setState(prev => ({
                ...prev,
                loading: false,
                error: error instanceof Error ? error.message : 'Erro ao fazer login',
            }));
            return null;
        }
    }, []);

    const loginWithGoogle = useCallback(async (idToken: string): Promise<AuthResponse | null> => {
        try {
            setState(prev => ({ ...prev, loading: true, error: null }));
            const response = await backendService.loginWithGoogle(idToken);
            const user = response.user;
            setState({
                isAuthenticated: true,
                user: user,
                loading: false,
                error: null,
            });
            return response;
        } catch (error) {
            setState(prev => ({
                ...prev,
                loading: false,
                error: error instanceof Error ? error.message : 'Erro ao fazer login com Google',
            }));
            return null;
        }

    }, []);

    const register = useCallback(async (idToken: string): Promise<AuthResponse | null> => {
        try {
            setState(prev => ({ ...prev, loading: true, error: null }));
            const response = await backendService.register(idToken);
            setState({
                isAuthenticated: true,
                user: response.user,
                loading: false,
                error: null,
            });
            return response;
        } catch (error) {
            setState(prev => ({
                ...prev,
                loading: false,
                error: error instanceof Error ? error.message : 'Erro ao registrar',
            }));
            return null;
        }
    }, []);

    const logout = useCallback(async () => {
        setState(prev => ({ ...prev, loading: true, error: null }));
        const response = await backendService.logout();
        if (!response.error) {
            setState({
                isAuthenticated: false,
                user: null,
                loading: false,
                error: null,
            });
        } else if (response.error) {
            logout();
        } else if (response.menssage) {
            return response;
        }
    }, []);

    const updatePhone = useCallback(async (phoneNumber: string): Promise<ProfileResponse | null> => {
        try {
            setState(prev => ({ ...prev, loading: true, error: null }));
            const response = await backendService.updatePhone(phoneNumber);
            setState(prev => ({
                ...prev,
                user: prev.user ? {
                    ...prev.user,
                    WhatsAppConnect: response.WhatsAppConnect
                } : null,
                loading: false,
                error: null,
            }));
            return response;
        } catch (error) {
            setState(prev => ({
                ...prev,
                loading: false,
                error: error instanceof Error ? error.message : 'Erro ao atualizar telefone',
            }));
            return null;
        }
    }, []);

    const verifyPhone = useCallback(async (code: string) => {
        try {
            setState(prev => ({ ...prev, loading: true, error: null }));
            const response = await backendService.verifyPhone(code);
            setState(prev => ({
                ...prev,
                user: prev.user ? { ...prev.user, phoneNumber: response.phoneNumber } : null,
                loading: false,
                error: null,
            }));
        } catch (error) {
            setState(prev => ({
                ...prev,
                loading: false,
                error: error instanceof Error ? error.message : 'Erro ao verificar telefone',
            }));
        }
    }, []);

    const updateUserName = useCallback(async (userName: string) => {
        try {
            setState(prev => ({ ...prev, loading: true, error: null }));
            const response = await backendService.updateUserName(userName);
            setState(prev => ({
                ...prev,
                user: prev.user ? {
                    ...prev.user,
                    displayName: response.displayName,
                } : null,
                loading: false,
                error: null,
            }));
        } catch (error) {
            setState(prev => ({
                ...prev,
                loading: false,
                error: error instanceof Error ? error.message : 'Erro ao atualizar perfil',
            }));
        }
    }, [])

    const updateTelegramChatId = useCallback(async (telegramUser: TelegramUser) => {
        try {
            setState(prev => ({ ...prev, loading: true, error: null }));
            const response = await backendService.updateTelegramChatId(telegramUser);
            setState(prev => ({
                ...prev,
                user: prev.user ? {
                    ...prev.user,
                    TelegramConect: response.TelegramConect,
                } : null,
                loading: false,
                error: null,
            }));
        } catch (error) {
            setState(prev => ({
                ...prev,
                loading: false,
                error: error instanceof Error ? error.message : 'Erro ao atualizar Chat Id',
            }));
        }
    }, [])

    const updateProfile = useCallback(async (data: { displayName: string; phoneNumber: string }) => {
        try {
            setState(prev => ({ ...prev, loading: true, error: null }));
            const response = await backendService.updateProfile(data);
            setState(prev => ({
                ...prev,
                user: prev.user ? {
                    ...prev.user,
                    displayName: response.displayName,
                    phoneNumber: response.phoneNumber,
                } : null,
                loading: false,
                error: null,
            }));
        } catch (error) {
            setState(prev => ({
                ...prev,
                loading: false,
                error: error instanceof Error ? error.message : 'Erro ao atualizar perfil',
            }));
        }
    }, []);

    useEffect(() => {
        const runFastLogin = async () => {
            await fastLogin();
        };
        runFastLogin();
    }, []);

    const value = {
        ...state,
        setState,
        login,
        fastLogin,
        loginWithGoogle,
        register,
        logout,
        updatePhone,
        verifyPhone,
        updateProfile,
        updateUserName,
        updateTelegramChatId,

    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuthContext() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuthContext deve ser usado dentro de um AuthProvider');
    }
    return context;
}