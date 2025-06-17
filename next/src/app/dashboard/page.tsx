'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@/context/AuthContext';
import { DashboardHeader } from '@/components/DashboardHeader/DashboardHeader';
import { DashboardContent } from '@/components/Dashboard/DashboardContent';
import AuthModal from '@/components/LandingPage/components/auth/AuthModal';
import Header from '@/components/LandingPage/components/landing/Header';
import { handleFeatureClick } from '../handleFeatureClick';
import { toast } from '@/components/LandingPage/components/ui/use-toast';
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

    return (
        <div>
            <Header currentUser={user} handleFeatureClick={handleFeatureClick} handleSignOut={handleFeatureClick} openAuthModal={openAuthModal} />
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