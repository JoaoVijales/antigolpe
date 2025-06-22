"use client"
import React, { useEffect, useState } from 'react';
import { motion, MotionProps } from 'framer-motion';
import { LayoutDashboard, AlertTriangle, ShieldCheck, BarChart3, Settings, LogOut, UserCircle, MessageSquare, HelpCircle, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import WelcomeSection from '@/components/dashboard/WelcomeSection';
import QuickActions from '@/components/dashboard/QuickActions';
import StatsSection from '@/components/dashboard/StatsSection';
import { useAuthContext } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { handleFeatureClick } from '../utils/handleFeatureClick';
import { Toaster } from '@/components/ui/toaster';
import DeviceSection from '@/components/profile/DeviceSection';
import PageLoader from '../PageLoader/PageLoader';
import type { HTMLAttributes } from "react";

interface CustomMotionProps extends MotionProps {
  className: string;
}

const DashboardPage = () => {
    const router = useRouter();
    const {user, loading } = useAuthContext();
    const [userName, setUserName] = useState('');
    const [plan, setPlan] = React.useState('Gratuito');;
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authModalInitialTab, setAuthModalInitialTab] = useState('login');

    const sidebarNavItems = [
        { icon: <LayoutDashboard className="w-5 h-5" />, label: "Visão Geral", action: () => router.push('/dashboard') },
        // { icon: <AlertTriangle className="w-5 h-5" />, label: "Alertas Recentes", action: () => handleFeatureClick("Alertas Recentes") },
        // { icon: <ShieldCheck className="w-5 h-5" />, label: "Verificações", action: () => handleFeatureClick("Verificações") },
        // { icon: <BarChart3 className="w-5 h-5" />, label: "Estatísticas", action: () => handleFeatureClick("Estatísticas") },
        { icon: <Settings className="w-5 h-5" />, label: "Configurações", action: () => router.push('/profile') },
        { icon: <MessageSquare className="w-5 h-5" />, label: "Feedback", action: () => router.push('/feedback') },
    ];

    const openAuthModal = (tab = 'login') => {
        setAuthModalInitialTab(tab);
        setIsAuthModalOpen(true);
    };

    const updatePlan = () => {
        if (user) {
            if (user.plan) {
                if (user.plan === 'Free') {
                    setPlan('Gratuito');
                } else if (user.plan === 'Basic') {
                    setPlan('Basico');
                } else if (user.plan === 'Pro') {
                    setPlan('Pro');
                }
            }
        }
    }

    useEffect(() => {
        if (!loading && !user) {
            //openAuthModal();
            //router.push('/')
        } else if (user) {
            setUserName(user?.displayName || user.email || 'Usuário');
            updatePlan()
            setIsAuthModalOpen(false);
        }

    }, [user, loading, router]);

    const MotionAside = motion<CustomMotionProps>(`aside`);
    const MotionDiv = motion<CustomMotionProps>('div');

    if (loading || !user) {
        //return <PageLoader />
    }

    return (
        <div className="flex h-screen bg-background text-foreground">
            <DeviceSection handleFeatureClick={handleFeatureClick} />
            <Toaster />
            <MotionAside
                initial={{ x: -250 }}
                animate={{ x: 0 }}
                transition={{ duration: 0.5, ease: "circOut" }}
                className="w-64 bg-neutral-900 p-6 flex flex-col justify-between border-r border-neutral-800 shadow-2xl"
            >
                <div>
                    <div className="flex items-center mb-10">
                        <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                            <ShieldAlert className="w-6 h-6 text-background" />
                        </div>
                        <span className="text-2xl font-bold gradient-text-cilada">É Cilada, Bot</span>
                    </div>
                    <nav className="space-y-3">
                        {sidebarNavItems.map((item, index) => (
                            <Button
                                key={index}
                                variant="ghost"
                                className="w-full justify-start text-gray-300 hover:bg-neutral-800 hover:text-white transition-colors duration-200"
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
                    onClick={() => router.push('/')}
                >
                    <LogOut className="w-5 h-5" />
                    <span className="ml-3">Sair</span>
                </Button>
            </MotionAside>

            <main className="flex-1 p-8 overflow-y-auto">
                <DashboardHeader user={user} userName={userName} handleFeatureClick={handleFeatureClick} />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <WelcomeSection userName={userName} />
                    <QuickActions navigate={router.push} handleFeatureClick={handleFeatureClick} />
                    <StatsSection user={user} handleFeatureClick={handleFeatureClick} plan={plan}/>

                    <MotionDiv
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-neutral-850 p-8 rounded-xl shadow-xl mt-8"
                    >
                        <h3 className="text-xl font-semibold text-white mb-4">Atividade Recente</h3>
                        <p className="text-gray-400">
                            Aqui você verá um feed de atividades recentes, como links verificados, alertas gerados e outras informações importantes.
                            Esta seção será implementada em breve! 🚧
                        </p>
                        <Button variant="link" className="text-primary mt-4 p-0 hover:text-yellow-400" onClick={() => handleFeatureClick()}>
                            Ver todos os relatórios
                        </Button>
                    </MotionDiv>
                </motion.div>
            </main>
        </div>
    );
};

export default DashboardPage