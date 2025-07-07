'use client';
import React, { use, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/LandingPage/components/ui/button';
import { Check } from 'lucide-react';
import { useAuthContext } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { backendService } from '@/services/backendService';
import { usePixelObserver } from '@/lib/fpixel';
import BannerTimer from './BannerTimer';

const PricingSection = ({ cardVariants, staggerContainer, handleFeatureClick, setSelectedPlan, openAuthModal }) => {
    const route = useRouter();
    const { user, loading } = useAuthContext();
    const ref = useRef(null);
    const hasTracked = useRef(false);

    const setPlan = async (plan) => {
        //console.log("setPlan recebe: ", plan)
        window.gtag('event', 'click_botao', {
            event_category: 'Interacao',
            event_label: `botao price => ${plan.ref}`,
        });

        if (plan.ref != "Free") {
            if (user) {
                if (user?.plan) {
                    if (user?.plan == "Free") {
                        //console.log("valor enviado para createCheckoutSession: ", plan.ref
                        const fbp = document.cookie.match(/_fbp=([^;]+)/)?.[1] || null;
                        const urlParams = new URLSearchParams(window.location.search);
                        const fbclid = urlParams.get('fbclid');
                        const response = await backendService.createCheckoutSession(plan.ref, fbp, fbclid);

                        route.push(response.url);
                    } else {
                        route.push('/profile')
                    }
                }
            } else {
                setSelectedPlan(plan);
                openAuthModal();
            }
        } else {
            route.push("https://t.me/ECiladaBot")
        }
    };

    const plans = [
        {
            name: "Gratuito",
            price: "R$ 0,00",
            period: "/mês",
            description: "Para uma demosntração",
            features: [
                "Verificação de links: 1/mês",
                "Um Dispositivo por conta",
                "Consulta avançada Reclame Aqui",
                "Checagem em sites oficiais",
            ],
            popular: false,
            buttonText: "Começar Grátis",
            ref: "Free",
            value: 0
        },
        {
            name: "Basico",
            price: "R$ 7,90",
            price_older: "R$ 15,00",
            period: "/mês",
            description: "Para proteção Basica",
            features: [
                "Verificação de links: 10/mês",
                "Um Dispositivo por conta",
                "Consulta avançada Reclame Aqui",
                "Checagem em sites oficiais",
            ],
            popular: true,
            buttonText: "Assinar Agora",
            ref: "Basic",
            value: 7.90,
            
        },
        {
            name: "Pro",
            price: "R$ 57,90",
            price_older: "R$ 110,00",
            period: "/mês",
            description: "Proteção completa extendida",
            features: [
                "Todos os recursos do Basic",
                "Verificação de links: 100/mês",
                "Consulta avançada Reclame Aqui",
                "Suporte prioritário"
            ],
            popular: false,
            buttonText: "Assinar Agora",
            ref: "Pro",
            value: 57.90,
            
        },
        // {
        //   name: "Ilimit",
        //   price: "R$ 897,90",
        //   period: "/mês",
        //   description: "Proteção ilimitada",
        //   features: [
        //     "Todos os recursos do Pro",
        //     "Acesso a Gratuito a novas funcionalidas",
        //     "Pesquisa ilimitadas",
        //     "Suporte dedicado"
        //   ],
        //   popular: false,
        //   buttonText: "Assinar Guardião",
        //   ref: "Ilimit"
        // }
    ];

    useEffect(() => {
        window.gtag('event', 'view_pricing', {
            event_category: 'Interacao',
            event_label: 'view_pricing',
        });
    }, [])

    usePixelObserver(ref, 'view_pricing', {
        origem: 'landing_page',
    });


    if (loading) return null;
    return (
        <section id="pricing" className="py-20 overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Planos <span className="gradient-text-cilada">flexíveis</span> para sua segurança
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        Escolha o plano ideal e navegue sem preocupações.
                    </p>
                </motion.div>

                <motion.div
                    className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            className={`glass-effect-cilada p-8 rounded-2xl relative ${plan.popular ? 'ring-2 ring-secondary glow-effect-cilada' : 'border border-primary/30'
                                }`}
                            whileHover={{ scale: 1.04, y: -7, transition: { duration: 0.25, ease: "circOut" } }}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                    <span className="bg-secondary text-background px-4 py-2 rounded-full text-sm font-semibold">
                                        Mais Popular
                                    </span>
                                </div>
                            )}

                            <div className="text-center mb-8">
                                
                                <h3 className="text-2xl font-bold mb-2 text-white">{plan.name}</h3>
                                <p className="text-gray-400 mb-4">{plan.description}</p>
                                {plan.price_older && (
                                    <BannerTimer/>
                                )}
                                {plan.price_older && (
                                    <div className="flex gap-4 items-baseline justify-center">
                                        
                                        <span className="text-gray-400 text-xl mb-2">de </span>
                                        <span className="text-primary text-xl line-through">{plan?.price_older}</span>
                                    </div>
                                    )}
                                <div className="flex  items-baseline justify-center">
                                    {plan.price_older && (
                                        <span className="text-gray-400 text-2xl mr-2 mb-1">por </span>
                                    )}
                                    <span className={`text-4xl font-bold ${plan.popular ? 'text-secondary' : 'gradient-text-cilada'}`}>{plan.price}</span>
                                    <span className="text-gray-400 ml-1">{plan.period}</span>
                                </div>
                                {plan.price_older && (
                                    <>
                                        <span className="text-gray-400 mb-2">até o cancelamento </span>
                                    </>
                                        
                                    )}
                            </div>

                            <ul className="space-y-3 mb-8">
                                {plan.features.map((feature, featureIndex) => (
                                    <li key={featureIndex} className="flex items-center">
                                        <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                                        <span className="text-gray-300">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button
                                className={`w-full ${plan.popular
                                    ? 'bg-secondary hover:bg-yellow-500 text-background'
                                    : 'bg-primary hover:bg-blue-500 text-primary-foreground'
                                    }`}
                                onClick={() => setPlan(plan)}
                            >
                                {plan.buttonText}
                            </Button>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default PricingSection;