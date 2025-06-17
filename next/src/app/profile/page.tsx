'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardHeader } from '@/components/DashboardHeader/DashboardHeader';
import { ProfileContent } from '@/components/Profile/ProfileContent';
import Header from '@/components/LandingPage/components/landing/Header';
import { handleFeatureClick } from '../handleFeatureClick';
import { handleSignOut } from '../handleSignOut';
import { useAuthContext } from '@/context/AuthContext';

export default function ProfilePage() {
    const router = useRouter();
    const {user, loading} = useAuthContext();
    const [userName, setUserName] = useState('');
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authModalInitialTab, setAuthModalInitialTab] = useState('login');
    const updateProfile = async (data: { displayName: string; phoneNumber: string }) => {
        // Implemente a lógica de atualização do perfil aqui
        // Por exemplo, você pode chamar uma API para atualizar os dados do usuário
        // e atualizar o estado local do componente
        return;
    };

    const openAuthModal = (tab = 'login') => {
        setAuthModalInitialTab(tab);
        setIsAuthModalOpen(true);
    };
    useEffect(() => {
        if (!loading && !user) {
            router.push('/dashboard');
        } else if (user) {
            setUserName(user.displayName || user.email || 'Usuário');
        }
    }, [user, loading, router]);

    const handleUpdateProfile = async (data: { displayName: string; phoneNumber: string }) => {
        if (!user) return;
        await updateProfile(data);
    };

    if (loading) {
        return <div>Carregando...</div>;
    }

    if (!user) {
        return null;
    }

    return (
        <div>
            <Header currentUser={user} handleFeatureClick={handleFeatureClick} handleSignOut={handleSignOut} openAuthModal={openAuthModal} />
            <ProfileContent
                user={{
                    displayName: user.displayName,
                    email: user.email,
                    phoneNumber: user.phoneNumber,
                }}
                onUpdateProfile={handleUpdateProfile}
            />
        </div>
    );
}