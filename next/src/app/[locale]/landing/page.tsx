"use client"
import React, { useState } from 'react';
import Header from '@/components/LandingPage/components/landing/Header';
import HeroSection from '@/components/LandingPage/components/landing/HeroSection';
import FeaturesSection from '@/components/LandingPage/components/landing/FeaturesSection';
import PricingSection from '@/components/LandingPage/components/landing/PricingSection';
import TestimonialsSection from '@/components/LandingPage/components/landing/TestimonialsSection';
import CtaSection from '@/components/LandingPage/components/landing/CtaSection';
import Footer from '@/components/LandingPage/components/landing/Footer';
import AuthModal from '@/components/LandingPage/components/auth/AuthModal';
import { useAuthContext } from '@/context/AuthContext';
import { handleFeatureClick } from '../utils/handleFeatureClick';
import { fadeInUp, cardVariants, staggerContainer } from '../animations';
import { Toaster } from '@/components/ui/toaster';
import Script from 'next/script';
import { useEffect } from 'react';
import { FB_PIXEL_ID } from "@/lib/fpixel";
import { PurchaseProvider, usePurchaseContext } from '@/context/PurchaseContext';

// Extend the Window interface to include fbq
declare global {
    interface Window {
        fbq?: (command: 'track' | 'init' | string, ...args: unknown[]) => void;
    }
}

function App() {
    const [authModalInitialTab, setAuthModalInitialTab] = useState('login');
    const { selectedPlan, setSelectedPlan, isAuthModalOpen, setAuthModalOpen } = usePurchaseContext();

    // Authcontext
    const { user, logout } = useAuthContext();

    const openAuthModal = (tab = 'login') => {
        setAuthModalInitialTab(tab);
        setAuthModalOpen(true);
    };

useEffect(() => {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
        window.fbq('track', 'PageView');
    }
}, []);
    return (
        <>
            {/* Injetar o script do Facebook Pixel */}
            <Script
                id="fb-pixel"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${FB_PIXEL_ID}');
          `,
                }}
            />
            <div className="min-h-screen dark-bg-cilada text-foreground">
                <Toaster />
                <Header
                    openAuthModal={openAuthModal}
                    currentUser={user}
                    handleSignOut={logout}
                />
                <main>
                    <HeroSection fadeInUp={fadeInUp} staggerContainer={staggerContainer} />
                    <FeaturesSection cardVariants={cardVariants} staggerContainer={staggerContainer} handleFeatureClick={handleFeatureClick} />
                    <PricingSection setSelectedPlan={setSelectedPlan} cardVariants={cardVariants} staggerContainer={staggerContainer} handleFeatureClick={handleFeatureClick} openAuthModal={openAuthModal} />
                    <TestimonialsSection cardVariants={cardVariants} staggerContainer={staggerContainer} />
                    <CtaSection fadeInUp={fadeInUp} />
                </main>
                <Footer handleFeatureClick={handleFeatureClick} />
                <AuthModal
                    isOpen={isAuthModalOpen}
                    onOpenChange={setAuthModalOpen}
                    initialTab={authModalInitialTab}
                    selectedPlan={selectedPlan}
                />
            </div>
        </>

    );
}

function LandingPage() {
    return (
        <PurchaseProvider>
            <App />
        </PurchaseProvider>
    );
}

export default LandingPage;