'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { handleFeatureClick } from '../utils/handleFeatureClick';
import { useAuthContext } from '@/context/AuthContext';


import React from 'react';
import { motion, MotionProps } from 'framer-motion';
import { LayoutDashboard, Settings, LogOut, MessageSquare, Send, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import  {Label}  from '@/components/ui/label';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import { Toaster } from '@/components/ui/toaster';
import { useLocale } from 'next-intl';

interface CustomMotionProps extends MotionProps {
  className: string;
}


Label.displayName = "Label";

export default function FeedbackPage() {
    const router = useRouter();
    const { user, loading, fastLogin } = useAuthContext();
    const [userName, setUserName] = useState('');
    const locale  = useLocale()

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
            setUserName(user.displayName || user.email?.split('@')[0] || 'Usuário');
        }
    }, [user, loading, router]);

    if (loading) {
        return <div>Carregando...</div>;
    }

    if (!user) {
        return null;
    }


    const sidebarNavItems = [
        { icon: <LayoutDashboard className="w-5 h-5" />, label: "Visão Geral", action: () => router.push(`/${locale}/dashboard`) },
        // { icon: <AlertTriangle className="w-5 h-5" />, label: "Alertas Recentes", action: () => handleFeatureClick("Alertas Recentes") },
        // { icon: <ShieldCheck className="w-5 h-5" />, label: "Verificações", action: () => handleFeatureClick("Verificações") },
        // { icon: <BarChart3 className="w-5 h-5" />, label: "Estatísticas", action: () => handleFeatureClick("Estatísticas") },
        { icon: <Settings className="w-5 h-5" />, label: "Configurações", action: () => router.push(`/${locale}/profile`) },
        { icon: <MessageSquare className="w-5 h-5" />, label: "Feedback", action: () => router.push(`/${locale}/feedback`) },
    ];

    const handleSubmitFeedback = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleFeatureClick();
    };
    const MotionAside = motion<CustomMotionProps>(`aside`);
    const MotionDiv = motion<CustomMotionProps>('div');
    return (
        <div className="flex h-screen bg-background text-foreground">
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
                <DashboardHeader user={user} userName={userName} />

                <MotionDiv
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="max-w-2xl mx-auto"
                >
                    <div className="mb-8">
                        <h2 className="text-3xl font-semibold text-white">Envie seu Feedback</h2>
                        <p className="text-gray-400 mt-1">Ajude-nos a melhorar o É Cilada, Bot! Sua opinião é muito importante.</p>
                    </div>

                    <form onSubmit={handleSubmitFeedback} className="space-y-6 bg-neutral-850 p-8 rounded-xl shadow-xl">
                        <div>
                            <Label htmlFor="name" className="text-gray-300">Seu Nome</Label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                defaultValue={userName}
                                readOnly
                                className="mt-1 block w-full bg-neutral-700 border-neutral-600 rounded-md shadow-sm py-2 px-3 text-gray-200 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                            />
                        </div>
                        <div>
                            <Label htmlFor="email" className="text-gray-300">Seu Email</Label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                defaultValue={user.email || ''}
                                readOnly
                                className="mt-1 block w-full bg-neutral-700 border-neutral-600 rounded-md shadow-sm py-2 px-3 text-gray-200 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                            />
                        </div>
                        <div>
                            <Label htmlFor="feedbackMessage" className="text-gray-300">Sua Mensagem</Label>
                            <Textarea
                                id="feedbackMessage"
                                name="feedbackMessage"
                                placeholder="Digite seu feedback aqui..."
                                className="mt-1 block w-full bg-neutral-700 border-neutral-600 rounded-md shadow-sm text-gray-200 focus:ring-primary focus:border-primary min-h-[150px]"
                                required
                            />
                        </div>
                        <Button type="submit" className="w-full bg-primary hover:bg-blue-500 text-primary-foreground flex items-center justify-center">
                            <Send className="w-4 h-4 mr-2" />
                            Enviar Feedback
                        </Button>
                    </form>
                </MotionDiv>
            </main>
        </div>
    );
};
