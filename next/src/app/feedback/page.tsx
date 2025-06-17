'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardHeader } from '@/components/DashboardHeader/DashboardHeader';
import { FeedbackContent } from '@/components/Feedback/FeedbackContent';
import styles from './page.module.css';
import Header from '@/components/LandingPage/components/landing/Header';
import { handleFeatureClick } from '../handleFeatureClick';
import { handleSignOut } from '../handleSignOut';
import { useAuthContext } from '@/context/AuthContext';

export default function FeedbackPage() {
    const router = useRouter();
    const { user, loading } = useAuthContext();
    const [userName, setUserName] = useState('');
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authModalInitialTab, setAuthModalInitialTab] = useState('login');

    const openAuthModal = (tab = 'login') => {
        setAuthModalInitialTab(tab);
        setIsAuthModalOpen(true);
    };

    useEffect(() => {
        if (!loading && !user) {
            router.push('/dashboard');
        }
    }, [user, loading, router]);

    const handleFeedbackSubmit = async (data: { type: string; message: string }): Promise<void> => {
        try {
            // TODO: Implementar integração com backend
            console.log('Feedback enviado:', data);
        } catch (error) {
            console.error('Erro ao enviar feedback:', error);
        }
    };

    if (loading) {
        return <div>Carregando...</div>;
    }

    if (!user) {
        return null;
    }

    return (
        <div className={styles.container}>
            <Header currentUser={user} handleFeatureClick={handleFeatureClick} handleSignOut={handleSignOut} openAuthModal={openAuthModal} />
            <main className={styles.main}>
                <FeedbackContent onSubmit={handleFeedbackSubmit} />
            </main>
        </div>
    );
}