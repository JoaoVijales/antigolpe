'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/LandingPage/components/ui/button';
import { Check } from 'lucide-react';
import { useAuthContext } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

const PricingSection = ({ cardVariants, staggerContainer, handleFeatureClick, setSelectedPlan, openAuthModal }) => {
    const route = useRouter();
    const { fastLogin } = useAuthContext();
    const setPlan = async (plan) => {
        const response = await fastLogin();
        if (response.ok) {
            route.push(plan.link);
        } else {
            console.error("Erro ao obter o token:", response.error);
        }
        setSelectedPlan(plan);
        openAuthModal();
    };
  const plans = [
    {
      name: "Gratuito",
      price: "R$ 0",
      period: "/sempre",
      description: "Para proteção essencial",
      features: [
        "Verificação de links (limitado)",
        "Consulta básica Reclame Aqui",
        "Alertas de golpes conhecidos"
      ],
      popular: false,
      buttonText: "Começar Grátis",
      ref: "Free"
    },
    {
      name: "Basico",
      price: "R$ 9,90",
      period: "/mês",
      description: "Proteção completa e ilimitada",
      features: [
        "Verificação de links ilimitada",
        "Consulta avançada Reclame Aqui",
        "Checagem em sites oficiais",
        "IA para detecção de novos golpes",
        "Suporte prioritário"
      ],
      popular: true,
      buttonText: "Assinar Protetor",
      ref: "Basic"
    },
    {
      name: "Pro",
      price: "R$ 19,90",
      period: "/mês",
      description: "Proteja toda a sua família",
      features: [
        "Todos os recursos do Protetor",
        "Até 5 contas do Telegram",
        "Relatórios de segurança familiar",
        "Configurações personalizadas por usuário"
      ],
      popular: false,
      buttonText: "Assinar Guardião",
      ref: "Pro"
    }
  ];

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
              className={`glass-effect-cilada p-8 rounded-2xl relative ${
                plan.popular ? 'ring-2 ring-secondary glow-effect-cilada' : 'border border-primary/30'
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
                <div className="flex items-baseline justify-center">
                  <span className={`text-4xl font-bold ${plan.popular ? 'text-secondary' : 'gradient-text-cilada'}`}>{plan.price}</span>
                  <span className="text-gray-400 ml-1">{plan.period}</span>
                </div>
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
                className={`w-full ${
                  plan.popular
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