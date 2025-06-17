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
import { AuthProvider, useAuthContext } from '@/context/AuthContext';
import { handleFeatureClick } from './handleFeatureClick';
import { fadeInUp, cardVariants, staggerContainer } from './animations';

function App() {
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authModalInitialTab, setAuthModalInitialTab] = useState('login');
    const [selectedPlan, setSelectedPlan] = useState(null);
    // Authcontext
    const { user } = useAuthContext();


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
                currentUser={user}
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
            <AuthModal
                isOpen={isAuthModalOpen}
                onOpenChange={setIsAuthModalOpen}
                initialTab={authModalInitialTab}
                selectedPlan={selectedPlan}
            />
        </div>
    );
}

export default App;