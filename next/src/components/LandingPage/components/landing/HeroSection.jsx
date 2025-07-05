
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/LandingPage/components/ui/button';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';

const HeroSection = ({ fadeInUp, staggerContainer }) => {
    
    const route = useRouter();
    const botUrl = 'https://t.me/ECiladaBot';
    const videoUrl = 'https://t.me/ECiladaBot';

    const handleClick = (label, url) => {
        window.gtag('event', 'click_botao', {
          event_category: 'Interacao',
          event_label: label,
        });
        if (typeof window !== 'undefined' && window.fbq) {
            window.fbq('trackCustom', label, {
                origin: 'hero_section',
            });
        }
        route.push(url)
    };
    
    return (
        <section className="pt-36 pb-24 hero-pattern-cilada">
            <div className="container mx-auto px-6">
                <motion.div
                    className="text-center max-w-3xl mx-auto"
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                >
                    <motion.div
                        variants={fadeInUp}
                        className="inline-flex items-center px-4 py-2 rounded-full glass-effect-cilada mb-8"
                    >
                        <ShieldCheck className="w-5 h-5 text-secondary mr-2" />
                        <span className="text-sm text-gray-300">Seu aliado contra golpes online!</span>
                    </motion.div>

                    <motion.h1
                        variants={fadeInUp}
                        className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight"
                    > 
                        Não perca <span className="gradient-text-cilada">Dinheiro</span><br />
                        Diga adeus às <span className="text-secondary">ciladas</span>!
                    </motion.h1>

                    <motion.p
                        variants={fadeInUp}
                        className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
                    >
                        O É Cilada, Bot analisa links suspeitos, verifica a reputação de lojas e produtos, e te protege de fraudes no Telegram. Simples, rápido e eficaz!
                    </motion.p>

                    <motion.div
                        variants={fadeInUp}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <Button
                            size="lg"
                            onClick={()=> handleClick(
                                url=botUrl,
                                label="botao_hero_telegram"
                            )}
                            className="bg-secondary hover:bg-yellow-500 text-background text-lg px-8 py-4 pulse-glow-cilada"
                        >
                            Adicionar ao Telegram
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            onClick={()=> handleClick(
                                label="Botao_hero_Ver_em_acao",
                                url=videoUrl)}
                            className="text-lg px-8 py-4 glass-effect-cilada border-primary text-primary hover:bg-primary/10"
                        >
                            Ver em Ação
                        </Button>
                    </motion.div>

                    <motion.div
                        variants={fadeInUp}
                        className="mt-16"
                    >
                        <img
                            className="rounded-2xl shadow-2xl mx-auto floating-animation tech-blue-glow w-full max-w-md h-auto"
                            alt="Interface do É Cilada, Bot no Telegram mostrando análise de link seguro"
                            src="https://images.unsplash.com/photo-1625708974337-fb8fe9af5711" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
