'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@/context/AuthContext';
import { DashboardHeader } from '@/components/DashboardHeader/DashboardHeader';
import { DashboardContent } from '@/components/Dashboard/DashboardContent';
import AuthModal from '@/components/LandingPage/components/auth/AuthModal';

export default function DashboardPage() {
    const router = useRouter();
    const { user, loading } = useAuthContext();
    const [userName, setUserName] = useState('');
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authModalInitialTab, setAuthModalInitialTab] = useState('login');
    const [selectedPlan] = useState(null);
    const openAuthModal = (tab = 'login') => {
        setAuthModalInitialTab(tab);
        setIsAuthModalOpen(true);
    };

    useEffect(() => {
        if (!loading && !user) {
            openAuthModal();
        } else if (user) {
            setUserName(user.displayName || user.email || 'Usuário');
        }
    }, [user, loading, router]);

    if (loading) { return <div>Carregando...</div>; }
    if (!user) { return null; }

    return (
        <div>
            <DashboardHeader userName={userName} />
            <DashboardContent />
            <AuthModal
                isOpen={isAuthModalOpen} 
                onOpenChange={setIsAuthModalOpen}
                initialTab={authModalInitialTab}
                selectedPlan={selectedPlan}
            />

        </div>
    );
}