"use client"
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/LandingPage/components/ui/button';
import { ShieldAlert, LogOut, UserCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/LandingPage/components/ui/dropdown-menu"

const Header = ({ openAuthModal, currentUser, handleSignOut }) => {
    const route = useRouter();
    const botUrl = 'https://t.me/ECiladaBot';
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
                        <a href="#features" className="text-gray-300 hover:text-primary transition-colors">Como Funciona</a>
                        <a href="#pricing" className="text-gray-300 hover:text-primary transition-colors">Planos</a>
                        <a href="#testimonials" className="text-gray-300 hover:text-primary transition-colors">Opiniões</a>
                        {currentUser ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="text-primary hover:bg-primary/10 focus-visible:ring-0">
                                        <UserCircle2 className="mr-2 h-5 w-5" />
                                        {currentUser?.displayName || currentUser?.email?.split('@')[0]}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56 bg-card border-border text-foreground">
                                    <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
                                    {currentUser?.plan != "Free" ? (
                                        <>
                                            <DropdownMenuSeparator className="bg-border" />
                                            <DropdownMenuItem onClick={() => route.push('/dashboard')} className="cursor-pointer hover:bg-input">
                                                Dashboard
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => route.push('/profile')} className="cursor-pointer hover:bg-input">
                                                Configurações
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => route.push('/feedback')} className="cursor-pointer hover:bg-input">
                                                Feedback
                                            </DropdownMenuItem>
                                        </>
                                    ) : (
                                        <>
                                            <DropdownMenuSeparator className="bg-border" />
                                            <DropdownMenuItem className="cursor-pointer hover:bg-input" onClick={() => {
                                                document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                                            }}>
                                                Fazer Upgrade
                                            </DropdownMenuItem>
                                        </>
                                    )}
                                    <DropdownMenuSeparator className="bg-border" />
                                    <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive focus:bg-destructive/10 cursor-pointer">
                                        <LogOut className="mr-2 h-4 w-4" />
                                        Sair
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <Button variant="outline" onClick={() => openAuthModal('login')} className="border-primary text-primary hover:bg-primary/10">
                                Entrar
                            </Button>
                        )}
                        {currentUser?.plan != "Free" ? (
                            <Button onClick={() => route.push('./dashboard')} className="bg-secondary hover:bg-yellow-500 text-background">
                                Dashboard
                            </Button>
                        ) : (
                            <Button onClick={() => route.push(botUrl)} className="bg-secondary hover:bg-yellow-500 text-background">
                                Testar Agora
                            </Button>
                        )}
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
                                    <DropdownMenuItem onClick={() => window.location.hash = "#features"} className="cursor-pointer hover:bg-input">Como Funciona</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => window.location.hash = "#pricing"} className="cursor-pointer hover:bg-input">Planos</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => window.location.hash = "#testimonials"} className="cursor-pointer hover:bg-input">Opiniões</DropdownMenuItem>
                                    <DropdownMenuSeparator className="bg-border" />
                                    <DropdownMenuItem onClick={() => route.push("/dashboard")} className="cursor-pointer hover:bg-input">Dashboard</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => route.push("/profile")} className="cursor-pointer hover:bg-input">Configurações</DropdownMenuItem>
                                    <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive focus:bg-destructive/10 cursor-pointer">
                                        <LogOut className="mr-2 h-4 w-4" />
                                        Sair
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <Button variant="outline" onClick={() => openAuthModal('login')} className="text-primary">
                                Entrar
                            </Button>
                        )}
                    </div>
                </div>
            </nav>
        </motion.header>
    );
};

export default Header;