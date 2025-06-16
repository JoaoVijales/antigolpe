'use client'
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogOverlay } from '@/components/LandingPage/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/LandingPage/components/ui/tabs';
import { Button } from '@/components/LandingPage/components/ui/button';
import { Input } from '@/components/LandingPage/components/ui/input';
import { Label } from '@/components/LandingPage/components/ui/label';
import { toast } from '@/components/LandingPage/components/ui/use-toast';
import { auth, googleProvider } from '@/lib/firebase.ts';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    sendPasswordResetEmail,
    signOut as firebaseSignOut
} from "firebase/auth";
import { Chrome } from 'lucide-react';
import { backendService } from '@/services/backendService';
import { useAuthContext } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

const AuthModal = ({ isOpen, onOpenChange, initialTab = "login", selectedPlan }) => {
    const [activeTab, setActiveTab] = useState(initialTab);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    // obter os metodos de autenticação da provider auth context
    const { register, login } = useAuthContext();
    const url_telegram_bot = 'https://t.me/eciladabot';
    const url_stripe_basic = '';
    const url_stripe_pro = '';
    const route = useRouter();

    useEffect(() => {
        setActiveTab(initialTab);
    }, [initialTab, isOpen]);

    const handleAuthSuccess = async (firebaseUser) => {
        try {
            const token = await firebaseUser.getIdToken();

            if (activeTab == 'register') {
                const response = await register(token);
                if (!response.ok) {
                    let errorMessage = 'Falha ao comunicar com o backend para login com Google.';
                    try {
                        const errorData = await response.clone().json();
                        errorMessage = errorData.message || errorMessage;
                    } catch (jsonErr) {
                        console.error('Erro ao ler JSON da resposta do backend:', jsonErr);
                    }
                    console.error('Resposta do backend:', response);
                    throw new Error(errorMessage);
                }
                if (selectedPlan.ref == "Gratuito") {
                    route.push(url_telegram_bot);
                }
                else if (selectedPlan.ref == "Free") {
                    route.push(url_stripe_basic);
                }
                else if (selectedPlan.ref == "Pro") {
                    route.push(url_stripe_pro);
                }
            }
            if (activeTab == 'login') {
                const response = await login(token);
                if (!response.ok) {
                    let errorMessage = 'Falha ao comunicar com o backend para login com Google.';
                    try {
                        const errorData = await response.clone().json();
                        errorMessage = errorData.message || errorMessage;
                    } catch (jsonErr) {
                        console.error('Erro ao ler JSON da resposta do backend:', jsonErr);
                    }
                    console.error('Resposta do backend:', response);
                    throw new Error(errorMessage);
                }
                if (selectedPlan) {
                    if (selectedPlan.ref == "Gratuito") {
                        route.push(url_telegram_bot);
                    }
                    else if (selectedPlan.ref == "Basic") {
                        route.push(url_stripe_basic);
                    }
                    else if (selectedPlan.ref == "Pro") {
                        route.push(url_stripe_pro);
                    }
                }
                else if (response.plan == "Free") {
                    route.push(url_telegram_bot);
                }
                else {
                    route.push("/dashboard");
                }
            }
            // Sucesso - backend deve setar o cookie
            toast({
                title: activeTab === 'register' ? "Cadastro realizado!" : "Login efetuado!",
                description: "Bem-vindo(a) ao É Cilada, Bot!",
                className: "bg-green-500 text-white border-green-600"
            });
            onOpenChange(false); // Fecha o modal

        } catch (backendError) {
            setError(`Erro no backend: ${backendError.message}`);
            toast({
                title: "Erro no Backend",
                description: backendError.message,
                variant: "destructive",
            });
            // Opcional: Fazer logout do Firebase se a integração com o backend falhar
            await firebaseSignOut(auth);
        }
    };

    const handleEmailPasswordAuth = async (e, type) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        if (type === 'register' && password !== confirmPassword) {
            setError("As senhas não coincidem.");
            setIsLoading(false);
            return;
        }

        try {
            let userCredential;
            if (type === 'register') {
                userCredential = await createUserWithEmailAndPassword(auth, email, password);
            } else {
                userCredential = await signInWithEmailAndPassword(auth, email, password);
            }
            await handleAuthSuccess(userCredential.user);
        } catch (firebaseError) {
            setError(firebaseError.message);
            toast({
                title: "Erro de Autenticação",
                description: firebaseError.message,
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        setIsLoading(true);
        setError('');
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const token = await result.user.getIdToken();
            const response = await backendService.loginWithGoogle(token);
            if (!response.ok) {
                let errorMessage = 'Falha ao comunicar com o backend para login com Google.';
                try {
                    const errorData = await response.clone().json();
                    errorMessage = errorData.message || errorMessage;
                } catch (jsonErr) {
                    console.error('Erro ao ler JSON da resposta do backend:', jsonErr);
                }
                console.error('Resposta do backend:', response);
                throw new Error(errorMessage);
            }

            toast({
                title: "Login com Google efetuado!",
                description: "Bem-vindo(a) ao É Cilada, Bot!",
                className: "bg-green-500 text-white border-green-600"
            });
            onOpenChange(false);
            if (selectedPlan) {
                if (selectedPlan.ref == "Free") {
                    window.location.href = url_telegram_bot;
                }
                else if (selectedPlan.ref == "Basic") {
                    window.location.href = url_stripe_basic;
                }
                else if (selectedPlan.ref == "Pro") {
                    window.location.href = url_stripe_pro;
                }
            }
            if (response.plan == "Free") {
                window.location.href = url_telegram_bot;
            } else {
                window.location.href = '/dashboard';
            }
        } catch (error) {
            setError(error.message);
            toast({
                title: "Erro no Login com Google",
                description: error.message,
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handlePasswordReset = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        if (!email) {
            setError("Por favor, insira seu email para redefinir a senha.");
            setIsLoading(false);
            return;
        }
        try {
            await sendPasswordResetEmail(auth, email);
            toast({
                title: "Email de Redefinição Enviado",
                description: "Verifique sua caixa de entrada para redefinir sua senha.",
                className: "bg-blue-500 text-white border-blue-600"
            });
            setActiveTab("login"); // Volta para a aba de login
        } catch (error) {
            setError(error.message);
            toast({
                title: "Erro ao Enviar Email",
                description: error.message,
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const clearForm = () => {
        setEmail('');
        setPassword('');
        setConfirmPassword('');
        setError('');
    }

    return (
        <Dialog open={isOpen} onOpenChange={(open) => {
            if (!open) clearForm();
            onOpenChange(open);
        }}>
            <DialogOverlay className="bg-black/70 backdrop-blur-sm" />
            <DialogContent className="sm:max-w-[425px] bg-card border-border text-foreground p-8 rounded-xl shadow-2xl overflow-y-scroll max-h-[90%] pointer-events-auto scrollbar scrollbar-thumb-blue-500 scrollbar-track-transparent">
                <DialogHeader className=" text-center">
                    <DialogTitle className="text-3xl font-bold gradient-text-cilada">
                        {activeTab === 'login' && 'Bem-vindo(a) de volta!'}
                        {activeTab === 'register' && 'Crie sua conta'}
                        {activeTab === 'forgotPassword' && 'Recuperar Senha'}
                    </DialogTitle>
                    <DialogDescription className="text-muted-foreground">
                        {activeTab === 'login' && 'Acesse sua conta para continuar.'}
                        {activeTab === 'register' && 'É rápido e fácil!'}
                        {activeTab === 'forgotPassword' && 'Enviaremos um link para seu email.'}
                    </DialogDescription>
                </DialogHeader>

                {error && <p className="text-destructive text-sm mb-4 text-center">{error}</p>}

                <Tabs value={activeTab} onValueChange={(newTab) => { clearForm(); setActiveTab(newTab); }} className="w-full">
                    {activeTab !== 'forgotPassword' && (
                        <>
                            <div className="relative mt-2 mb-6">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t border-border" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-card px-2 text-muted-foreground">
                                        continue com
                                    </span>
                                </div>
                            </div>
                            <Button variant="outline" className="w-full border-border hover:bg-accent" onClick={handleGoogleSignIn} disabled={isLoading}>
                                <Chrome className="mr-2 h-5 w-5 text-[#DB4437]" /> Google
                            </Button>
                            <div className="relative my-6">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t border-border" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-card px-2 text-muted-foreground">
                                        Ou
                                    </span>
                                </div>
                            </div>
                        </>
                    )}
                    <TabsList className="grid w-full grid-cols-2 mb-6 bg-input">
                        <TabsTrigger value="login" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Login</TabsTrigger>
                        <TabsTrigger value="register" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Cadastro</TabsTrigger>
                    </TabsList>

                    <TabsContent value="login">
                        <form onSubmit={(e) => handleEmailPasswordAuth(e, 'login')} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="login-email">Email</Label>
                                <Input id="login-email" type="email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="bg-background border-border focus:ring-primary" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="login-password">Senha</Label>
                                <Input id="login-password" type="password" placeholder="Sua senha" value={password} onChange={(e) => setPassword(e.target.value)} required className="bg-background border-border focus:ring-primary" />
                            </div>
                            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" disabled={isLoading}>
                                {isLoading ? 'Entrando...' : 'Entrar'}
                            </Button>
                            <Button variant="link" type="button" onClick={() => { clearForm(); setActiveTab('forgotPassword'); }} className="w-full text-sm text-primary hover:text-primary/80 p-0">
                                Esqueceu a senha?
                            </Button>
                        </form>
                    </TabsContent>

                    <TabsContent value="register">
                        <form onSubmit={(e) => handleEmailPasswordAuth(e, 'register')} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="register-email">Email</Label>
                                <Input id="register-email" type="email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="bg-background border-border focus:ring-primary" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="register-password">Senha</Label>
                                <Input id="register-password" type="password" placeholder="Crie uma senha forte" value={password} onChange={(e) => setPassword(e.target.value)} required className="bg-background border-border focus:ring-primary" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="confirm-password">Confirmar Senha</Label>
                                <Input id="confirm-password" type="password" placeholder="Repita a senha" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required className="bg-background border-border focus:ring-primary" />
                            </div>
                            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" disabled={isLoading}>
                                {isLoading ? 'Criando conta...' : 'Criar Conta'}
                            </Button>
                        </form>
                    </TabsContent>

                    <TabsContent value="forgotPassword">
                        <form onSubmit={handlePasswordReset} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="reset-email">Email</Label>
                                <Input id="reset-email" type="email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="bg-background border-border focus:ring-primary" />
                            </div>
                            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" disabled={isLoading}>
                                {isLoading ? 'Enviando...' : 'Enviar Link de Redefinição'}
                            </Button>
                            <Button variant="link" type="button" onClick={() => { clearForm(); setActiveTab('login'); }} className="w-full text-sm text-primary hover:text-primary/80 p-0">
                                Voltar para Login
                            </Button>
                        </form>
                    </TabsContent>
                </Tabs>


            </DialogContent>
        </Dialog>
    );
};

export default AuthModal;