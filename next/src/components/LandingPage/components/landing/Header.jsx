"use client"
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/LandingPage/components/ui/button';
import { ShieldAlert, LogOut, UserCircle2, Globe } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/LandingPage/components/ui/dropdown-menu"
import { useTranslations, useLocale } from 'next-intl';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const Header = ({ openAuthModal, currentUser, handleSignOut }) => {
    const route = useRouter();
    const t = useTranslations('Header');
    const botUrl = 'https://t.me/ECiladaBot';
    const pathname = usePathname();
    const locale  = useLocale()

    const getLocalizedPath = (locale) => {
        const pathSegments = pathname.split('/');
        pathSegments[1] = locale; // Replace the locale segment
        return pathSegments.join('/');
    };

    return (
        <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed top-0 w-full z-50 glass-effect-cilada"
        >
            <nav className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <motion.div
                        className="flex items-center space-x-2 cursor-pointer"
                        whileHover={{ scale: 1.05 }}
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    >
                        <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                            <ShieldAlert className="w-6 h-6 text-background" />
                            
                        </div>
                        <span className="text-2xl font-bold gradient-text-cilada">É Cilada, Bot</span>
                    </motion.div>

                    <div className="hidden md:flex items-center space-x-6">
                        <a href="#features" className="text-gray-300 hover:text-primary transition-colors">{t('howItWorks')}</a>
                        <a href="#pricing" className="text-gray-300 hover:text-primary transition-colors">{t('plans')}</a>
                        <a href="#testimonials" className="text-gray-300 hover:text-primary transition-colors">{t('testimonials')}</a>
                        {currentUser ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="text-primary hover:bg-primary/10 focus-visible:ring-0">
                                        <UserCircle2 className="mr-2 h-5 w-5" />
                                        {currentUser?.displayName || currentUser?.email?.split('@')[0]}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56 bg-card border-border text-foreground">
                                    <DropdownMenuLabel>{t('myAccount')}</DropdownMenuLabel>
                                    {currentUser?.plan != "Free" ? (
                                        <>
                                            <DropdownMenuSeparator className="bg-border" />
                                            <DropdownMenuItem onClick={() => route.push(`/${locale}/dashboard`)} className="cursor-pointer hover:bg-input">
                                                {t('dashboard')}
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => route.push(`/${locale}/profile`)} className="cursor-pointer hover:bg-input">
                                                {t('settings')}
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => route.push(`/${locale}/feedback`)} className="cursor-pointer hover:bg-input">
                                                {t('feedback')}
                                            </DropdownMenuItem>
                                        </>
                                    ) : (
                                        <>
                                            <DropdownMenuSeparator className="bg-border" />
                                            <DropdownMenuItem className="cursor-pointer hover:bg-input" onClick={() => {
                                                document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                                            }}>
                                                {t('upgrade')}
                                            </DropdownMenuItem>
                                        </>
                                    )}
                                    <DropdownMenuSeparator className="bg-border" />
                                    <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive focus:bg-destructive/10 cursor-pointer">
                                        <LogOut className="mr-2 h-4 w-4" />
                                        {t('logout')}
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <Button variant="outline" onClick={() => openAuthModal('login')} className="border-primary text-primary hover:bg-primary/10">
                                {t('login')}
                            </Button>
                        )}
                        {currentUser?.plan != "Free" ? (
                            <Button onClick={() => route.push(`/${locale}/dashboard`)} className="bg-secondary hover:bg-yellow-500 text-background">
                                {t('dashboard')}
                            </Button>
                        ) : (
                            <Button onClick={() => route.push(botUrl)} className="bg-secondary hover:bg-yellow-500 text-background">
                                {t('testNow')}
                            </Button>
                        )}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="text-primary hover:bg-primary/10 focus-visible:ring-0">
                                    <Globe className="mr-2 h-5 w-5" />
                                    {t('language')}
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-40 bg-card border-border text-foreground">
                                <DropdownMenuItem asChild>
                                    <Link href={getLocalizedPath('pt')} locale="pt" className="cursor-pointer hover:bg-input">
                                        {t('pt')}
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href={getLocalizedPath('en')} locale="en" className="cursor-pointer hover:bg-input">
                                        {t('en')}
                                    </Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                    <div className="md:hidden">
                        {currentUser ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10 focus-visible:ring-0">
                                        <UserCircle2 className="h-6 w-6" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="bg-card border-border text-foreground">
                                    <DropdownMenuLabel>{currentUser?.displayName || currentUser?.email?.split('@')[0]}</DropdownMenuLabel>
                                    <DropdownMenuSeparator className="bg-border" />
                                    <DropdownMenuItem onClick={() => window.location.hash = "#features"} className="cursor-pointer hover:bg-input">{t('howItWorks')}</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => window.location.hash = "#pricing"} className="cursor-pointer hover:bg-input">{t('plans')}</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => window.location.hash = "#testimonials"} className="cursor-pointer hover:bg-input">{t('testimonials')}</DropdownMenuItem>
                                    <DropdownMenuSeparator className="bg-border" />
                                    <DropdownMenuItem onClick={() => route.push(`/${locale}/dashboard`)} className="cursor-pointer hover:bg-input">{t('dashboard')}</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => route.push(`/${locale}/profile`)} className="cursor-pointer hover:bg-input">{t('settings')}</DropdownMenuItem>
                                    <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive focus:bg-destructive/10 cursor-pointer">
                                        <LogOut className="mr-2 h-4 w-4" />
                                        {t('logout')}
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator className="bg-border" />
                                    <DropdownMenuItem asChild>
                                        <Link href={getLocalizedPath('pt')} locale="pt" className="cursor-pointer hover:bg-input">
                                            {t('pt')}
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href={getLocalizedPath('en')} locale="en" className="cursor-pointer hover:bg-input">
                                            {t('en')}
                                        </Link>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <Button variant="outline" onClick={() => openAuthModal('login')} className="text-primary">
                                {t('login')}
                            </Button>
                        )}
                    </div>
                </div>
            </nav>
        </motion.header>
    );
};

export default Header;