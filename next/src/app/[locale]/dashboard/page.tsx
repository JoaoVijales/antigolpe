"use client"
import React, { useEffect, useState, useCallback } from 'react';
import { motion, MotionProps } from 'framer-motion';
import { LayoutDashboard, Settings, LogOut, MessageSquare, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import WelcomeSection from '@/components/dashboard/WelcomeSection';
import QuickActions from '@/components/dashboard/QuickActions';
import StatsSection from '@/components/dashboard/StatsSection';
import { useAuthContext } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { handleFeatureClick } from '../utils/handleFeatureClick';
import { Toaster } from '@/components/ui/toaster';
import { useLocale } from 'next-intl';

interface CustomMotionProps extends MotionProps {
  className: string;
}

const DashboardPage = () => {
    const router = useRouter();
    const {user, loading, fastLogin } = useAuthContext();
    const [userName, setUserName] = useState('');
    const [plan, setPlan] = React.useState('Gratuito');
    const locale  = useLocale()
    

    const sidebarNavItems = [
        { icon: <LayoutDashboard className="w-5 h-5" />, label: "Visão Geral", action: () => router.push(`/${locale}/dashboard`) },
        { icon: <Settings className="w-5 h-5" />, label: "Configurações", action: () => router.push(`/${locale}/profile`) },
        { icon: <MessageSquare className="w-5 h-5" />, label: "Feedback", action: () => router.push(`/${locale}/feedback`) },
    ];

    

    const updatePlan = useCallback(() => {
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
    }, [user, setPlan]);

    const checkLogin = async () => {
        const response = await fastLogin();
        if (!response?.user) {
        router.push(`/${locale}`);
        }
    };

    useEffect( () => {
        if (!loading && !user) {   
            checkLogin();    
        } else if (user) {
            setUserName(user?.displayName || user.email?.split('@')[0] || 'Usuário');
            updatePlan()
        }

    }, [user, loading, router, updatePlan]);

    const MotionAside = motion<CustomMotionProps>(`aside`);
    const MotionDiv = motion<CustomMotionProps>('div');

    return (
        <div className="flex h-screen bg-background text-foreground">
            <Toaster />
            <MotionAside
                initial={{ x: -250 }}
                animate={{ x: 0 }}
                transition={{ duration: 0.5, ease: "circOut" }}
                className=" hidden md:flex w-64 bg-neutral-900 p-6  flex-col justify-between border-r border-neutral-800 shadow-2xl"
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
                    onClick={() => router.push(`/${locale}`)}
                >
                    <LogOut className="w-5 h-5" />
                    <span className="ml-3">Sair</span>
                </Button>
            </MotionAside>

            <main className="flex-1 p-8 overflow-y-auto">
                <DashboardHeader user={user} userName={userName}/>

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