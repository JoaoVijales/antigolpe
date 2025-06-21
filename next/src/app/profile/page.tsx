"use client"
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { handleFeatureClick } from '../utils/handleFeatureClick';
import { useAuthContext } from '@/context/AuthContext';
import React from 'react';
import { motion, MotionProps } from 'framer-motion';
import { LayoutDashboard, AlertTriangle, ShieldCheck, BarChart3, Settings, LogOut, MessageSquare, User, Smartphone, Lock, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import ProfileContent from '@/components/profile/ProfileContent';
import DeviceSection from '@/components/profile/DeviceSection';
import SecuritySection from '@/components/profile/SecuritySection';
import { Toaster } from '@/components/ui/toaster';
import AuthModal from '@/components/LandingPage/components/auth/AuthModal';

interface CustomMotionProps extends MotionProps {
  className: string;
}

export default function ProfilePage() {
    const router = useRouter();
    const { user, loading, updateUserName } = useAuthContext();
    const [userName, setUserName] = useState('');
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authModalInitialTab, setAuthModalInitialTab] = useState('forgotPassword');

    const sidebarNavItems = [
        { icon: <LayoutDashboard className="w-5 h-5" />, label: "Visão Geral", action: () => router.push('/dashboard') },
        // { icon: <AlertTriangle className="w-5 h-5" />, label: "Alertas Recentes", action: () => handleFeatureClick("Alertas Recentes") },
        // { icon: <ShieldCheck className="w-5 h-5" />, label: "Verificações", action: () => handleFeatureClick("Verificações") },
        // { icon: <BarChart3 className="w-5 h-5" />, label: "Estatísticas", action: () => handleFeatureClick("Estatísticas") },
        { icon: <Settings className="w-5 h-5" />, label: "Configurações", action: () => router.push('/profile') },
        { icon: <MessageSquare className="w-5 h-5" />, label: "Feedback", action: () => router.push('/feedback') },
    ];

    const updateProfile = async (userName: string) => {
         await updateUserName(userName)
        return;
     };

    // const openAuthModal = (tab = 'login') => {
    //     setAuthModalInitialTab(tab);
    //     setIsAuthModalOpen(true);
    // };

    // const handleUpdateProfile = async (data) => {
    //     if (!user) return;
    //     await updateProfile(data);
    // };

    useEffect(() => {
        if (!loading && !user) {
            router.push('/dashboard');
        } else if (user) {
            setUserName(user.displayName || user.email || 'Usuário');
        }
    }, [user, loading, router]);

    if (loading) {
        return <div>Carregando...</div>;
    }

    if (!user) {
        return null;
    }
    const MotionAside = motion<CustomMotionProps>(`aside`);
    const MotionDiv = motion<CustomMotionProps>('div');;

    return (
        <div className="flex h-screen bg-background text-foreground">
            <AuthModal
                isOpen={isAuthModalOpen}
                onOpenChange={setIsAuthModalOpen}
                initialTab={authModalInitialTab}
                selectedPlan={false}
            />
            <Toaster/>
            <MotionAside
                initial={{ x: -250 }}
                animate={{ x: 0 }}
                transition={{ duration: 0.5, ease: "circOut" }}
                className="w-64 bg-neutral-900 p-6 flex flex-col justify-between border-r border-neutral-800 shadow-2xl"
            >
                <div>
                    <div className="flex items-center mb-10">
                        <img src="/logo-cilada-bot-icon.png" alt="É Cilada, Bot Logo" className="h-10 w-10 mr-3" />
                        <h1 className="text-2xl font-bold gradient-text-cilada">É Cilada, Bot</h1>
                    </div>
                    <nav className="space-y-3">
                        {sidebarNavItems.map((item, index) => (
                            <Button
                                key={index}
                                variant="ghost"
                                className={`w-full justify-start text-gray-300 hover:bg-neutral-800 hover:text-white transition-colors duration-200 ${window.location.pathname.includes('/profile') && item.label === "Configurações" ? "bg-primary/20 text-primary" : ""}`}
                                onClick={item.action}
                            >
                                {item.icon}
                                <span className="ml-3">{item.label}</span>
                            </Button>
                        ))}
                    </nav>
                </div>
                <Button
                    variant="ghost"
                    className="w-full justify-start text-gray-300 hover:bg-neutral-800 hover:text-red-500 transition-colors duration-200 mt-auto"
                    onClick={() => router.push('/dashboard')}
                >
                    <LogOut className="w-5 h-5" />
                    <span className="ml-3">Sair</span>
                </Button>
            </MotionAside>

            <main className="flex-1 p-8 overflow-y-auto">
                <DashboardHeader user={user} userName={userName} handleFeatureClick={handleFeatureClick} />

                <MotionDiv
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="max-w-3xl mx-auto"
                >
                    <div className="mb-8">
                        <h2 className="text-3xl font-semibold text-white">Configurações do Perfil</h2>
                        <p className="text-gray-400 mt-1">Gerencie suas informações pessoais, dispositivos conectados e segurança da conta.</p>
                    </div>

                    <ProfileContent user={user} userName={userName} updateUser={updateProfile} handleFeatureClick={handleFeatureClick} />
                    <DeviceSection handleFeatureClick={handleFeatureClick} />
                    <SecuritySection 
                        handleFeatureClick={handleFeatureClick} 
                        setAuthModalInitialTab={setAuthModalInitialTab}
                        setIsAuthModalOpen={setIsAuthModalOpen}
                    />
                </MotionDiv>
            </main>
        </div>
    );
};
