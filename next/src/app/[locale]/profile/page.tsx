"use client"
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { handleFeatureClick } from '../utils/handleFeatureClick';
import { useAuthContext } from '@/context/AuthContext';
import React from 'react';
import { motion, MotionProps } from 'framer-motion';
import { LayoutDashboard, Settings, LogOut, MessageSquare, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import ProfileContent from '@/components/profile/ProfileContent';
import DeviceSection from '@/components/profile/DeviceSection';
import SecuritySection from '@/components/profile/SecuritySection';
import { Toaster } from '@/components/ui/toaster';
import AuthModal from '@/components/LandingPage/components/auth/AuthModal';
import { useLocale } from 'next-intl';


interface CustomMotionProps extends MotionProps {
  className: string;
}

export default function ProfilePage() {
    const router = useRouter();
    const pathname = usePathname();
    const { user, loading, updateUserName, fastLogin } = useAuthContext();
    const [userName, setUserName] = useState('');
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authModalInitialTab, setAuthModalInitialTab] = useState('forgotPassword');
    const locale  = useLocale()

    const sidebarNavItems = [
        { icon: <LayoutDashboard className="w-5 h-5" />, label: "Visão Geral", action: () => router.push(`/${locale}/dashboard`) },
        // { icon: <AlertTriangle className="w-5 h-5" />, label: "Alertas Recentes", action: () => handleFeatureClick("Alertas Recentes") },
        // { icon: <ShieldCheck className="w-5 h-5" />, label: "Verificações", action: () => handleFeatureClick("Verificações") },
        // { icon: <BarChart3 className="w-5 h-5" />, label: "Estatísticas", action: () => handleFeatureClick("Estatísticas") },
        { icon: <Settings className="w-5 h-5" />, label: "Configurações", action: () => router.push(`/${locale}/profile`) },
        { icon: <MessageSquare className="w-5 h-5" />, label: "Feedback", action: () => router.push(`/${locale}/feedback`) },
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

    const checkLogin = async () => {
        const response = await fastLogin();
        if (!response?.user) {
        router.push(`/${locale}`);
        }
    }

    useEffect(() => {
        if (!loading && !user) {   
            checkLogin();
            
        } else if (user) {
            setUserName(user?.displayName || user.email?.split('@')[0] || 'Usuário');
        }
    }, [user, loading, router]);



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
                className="hidden md:flex w-64 bg-neutral-900 p-6 flex-col justify-between border-r border-neutral-800 shadow-2xl"
            >
                <div>
                    <div className="flex items-center mb-10">
                        <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                            <ShieldAlert className="w-6 h-6 text-background" />
                        </div>
                        <h1 className="text-2xl font-bold gradient-text-cilada">É Cilada, Bot</h1>
                    </div>
                    <nav className="space-y-3">
                        {sidebarNavItems.map((item, index) => (
                            <Button
                                key={index}
                                variant="ghost"
                                className={`w-full justify-start text-gray-300 hover:bg-neutral-800 hover:text-white transition-colors duration-200 ${pathname.includes('/profile') && item.label === "Configurações" ? "bg-primary/20 text-primary" : ""}`}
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
                <DashboardHeader user={user} userName={userName}/>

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
