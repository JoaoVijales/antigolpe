'use client'
import React, { useState } from 'react';
import { Toaster } from '@/components/LandingPage/components/ui/toaster';
import Header from '@/components/LandingPage/components/landing/Header';
import HeroSection from '@/components/LandingPage/components/landing/HeroSection';
import FeaturesSection from '@/components/LandingPage/components/landing/FeaturesSection';
import PricingSection from '@/components/LandingPage/components/landing/PricingSection';
import TestimonialsSection from '@/components/LandingPage/components/landing/TestimonialsSection';
import CtaSection from '@/components/LandingPage/components/landing/CtaSection';
import Footer from '@/components/LandingPage/components/landing/Footer';
import AuthModal from '@/components/LandingPage/components/auth/AuthModal';
import { toast } from '@/components/LandingPage/components/ui/use-toast';
import { AuthProvider } from '@/context/AuthContext';

export const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }
};

export const cardVariants = {
    initial: { opacity: 0, y: 70, scale: 0.90 },
    animate: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.7, ease: [0.4, 0.0, 0.2, 1] }
    }
};

export const staggerContainer = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.15
        }
    }
};

export const handleFeatureClick = () => {
    toast({
        title: "🚧 Funcionalidade em desenvolvimento!",
        description: "Esta área ainda está sendo construída. Volte em breve para novidades! 🚀",
        variant: "default",
        className: "bg-secondary text-secondary-foreground border-secondary/50"
    });
};

function App() {
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authModalInitialTab, setAuthModalInitialTab] = useState('login');
    const [currentUser, setCurrentUser] = useState(null);
    const [selectedPlan, setSelectedPlan] = useState(null);

    const openAuthModal = (tab = 'login') => {
        setAuthModalInitialTab(tab);
        setIsAuthModalOpen(true);
    };

    const handleSignOut = async () => {
        try {
            toast({
                title: "Logout realizado!",
                description: "Você foi desconectado com sucesso.",
                className: "bg-blue-500 text-white border-blue-600"
            });
            setCurrentUser(null);
        } catch (error) {
            toast({
                title: "Erro ao Sair",
                //description: error.message,
                variant: "destructive",
            });
        }
    };

    return (
        <div className="min-h-screen dark-bg-cilada text-foreground">
            <Toaster />
            <Header
                openAuthModal={openAuthModal}
                currentUser={currentUser}
                handleSignOut={handleSignOut}
                handleFeatureClick={handleFeatureClick}
            />
            <main>
                <HeroSection fadeInUp={fadeInUp} staggerContainer={staggerContainer} handleFeatureClick={handleFeatureClick} openAuthModal={openAuthModal} />
                <FeaturesSection cardVariants={cardVariants} staggerContainer={staggerContainer} handleFeatureClick={handleFeatureClick} />
                <AuthProvider>
                    <PricingSection setSelectedPlan={setSelectedPlan} cardVariants={cardVariants} staggerContainer={staggerContainer} handleFeatureClick={handleFeatureClick} openAuthModal={openAuthModal} />
                </AuthProvider>
                <TestimonialsSection cardVariants={cardVariants} staggerContainer={staggerContainer} />
                <CtaSection fadeInUp={fadeInUp} handleFeatureClick={handleFeatureClick} openAuthModal={openAuthModal} />
            </main>
            <Footer handleFeatureClick={handleFeatureClick} />
            <AuthProvider>
                <AuthModal
                    isOpen={isAuthModalOpen}
                    onOpenChange={setIsAuthModalOpen}
                    initialTab={authModalInitialTab}
                    selectedPlan={selectedPlan}
                />
            </AuthProvider>
        </div>
    );
}

export default App;