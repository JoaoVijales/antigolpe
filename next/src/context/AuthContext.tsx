'use client';

import React, { createContext, useContext, useState, ReactNode, useCallback, useEffect } from 'react';
// Importar e inicializar o Firebase SDK v9+ de forma adequada para Next.js
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth'; // Importar funções de auth

// TODO: Importar backendService
// import { backendService } from '@/services/api'; // Ajustar o caminho conforme necessário
import { backendService } from '@/services/backendService';

// TODO: Obter a configuração do Firebase de forma segura (variáveis de ambiente)
// Usando a config encontrada no código antigo temporariamente
const firebaseConfig = {
    apiKey: "AIzaSyCirroxmPsvwMx83Qow8BMIxZm-RYj5OXw", // TODO: Substituir por var de ambiente
    authDomain: "antigolpe-9d5e3.firebaseapp.com", // TODO: Substituir por var de ambiente
    projectId: "antigolpe-9d5e3", // TODO: Substituir por var de ambiente
    storageBucket: "antigolpe-9d5e3.firebasestorage.app", // TODO: Substituir por var de ambiente
    messagingSenderId: "997074583987", // TODO: Substituir por var de ambiente
    appId: "1:997074583987:web:0cc3cdc764cebce7c98bc6", // TODO: Substituir por var de ambiente
    measurementId: "G-9CZ3CGJWQR" // TODO: Substituir por var de ambiente
};

// Inicializar Firebase de forma segura no Next.js (evitar reinicialização no SSR)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

interface AuthState {
    isAuthenticated: boolean;
    user: {
        id: string;
        email: string;
        displayName?: string | null;
        phoneNumber?: string | null;
        limit: number | null;
        usedLimit: number | null;
        plan: string | null;
    } | null;
    loading: boolean;
    error: string | null;
}

interface Logout {
    mensage: boolean;
    error?: string;
}

interface AuthContextType extends AuthState {
    login: (idToken: string) => Promise<void>;
    loginWithGoogle: (idToken: string) => Promise<void>;
    register: (idToken: string) => Promise<void>;
    logout: () => void;
    updatePhone: (phoneNumber: string) => Promise<void>;
    verifyPhone: (code: string) => Promise<void>;
    updateProfile: (data: { displayName: string; phoneNumber: string }) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [state, setState] = useState<AuthState>({
        isAuthenticated: false,
        user: null,
        loading: false,
        error: null,
    });

    const fastLogin = useCallback(async () => {
        try {
            setState(prev => ({ ...prev, loading: true, error: null }));
            const response = await backendService.fastLogin();
            setState({
                isAuthenticated: true,
                user: response.user,
                loading: false,
                error: null,
            });
        } catch (error) {
            setState(prev => ({
                ...prev,
                loading: false,
                error: error instanceof Error ? error.message : 'Erro ao fazer login',
            }));
        }
    }, []);

    const login = useCallback(async (idToken: string) => {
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
        } catch (error) {
            setState(prev => ({
                ...prev,
                loading: false,
                error: error instanceof Error ? error.message : 'Erro ao fazer login',
            }));
        }
    }, []);

    const loginWithGoogle = useCallback(async (idToken: string) => {
        try {
            setState(prev => ({ ...prev, loading: true, error: null }));
            const response = await backendService.loginWithGoogle(idToken);       
            setState({
                isAuthenticated: true,
                user: response.user,
                loading: false,
                error: null,
            });
        } catch (error) {
            setState(prev => ({
                ...prev,
                loading: false,
                error: error instanceof Error ? error.message : 'Erro ao fazer login com Google',
            }));
        }
    }, []);

    const register = useCallback(async (idToken: string) => {
        try {
            setState(prev => ({ ...prev, loading: true, error: null }));
            const response = await backendService.register(idToken);
            setState({
                isAuthenticated: true,
                user: response.user,
                loading: false,
                error: null,
            });
        } catch (error) {
            setState(prev => ({
                ...prev,
                loading: false,
                error: error instanceof Error ? error.message : 'Erro ao registrar',
            }));
        }
    }, []);

    const logout = useCallback(async() => {
        setState(prev => ({ ...prev, loading: true, error: null }));
        const response = await backendService.logout();;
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

    const updatePhone = useCallback(async (phoneNumber: string) => {
        try {
            setState(prev => ({ ...prev, loading: true, error: null }));
            const response = await backendService.updatePhone(phoneNumber);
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
                error: error instanceof Error ? error.message : 'Erro ao atualizar telefone',
            }));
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
        fastLogin();
        if (state.user) {
            console.log(`estado do useEffect: ${state.user}`);
        }
    }, [fastLogin]);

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