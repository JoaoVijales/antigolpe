"use client"
import React, { useState } from 'react';
import { motion, MotionProps } from 'framer-motion';
import Header from '@/components/LandingPage/components/landing/Header';
import Footer from '@/components/LandingPage/components/landing/Footer';
import { useAuthContext } from '@/context/AuthContext';
import { handleFeatureClick } from '../utils/handleFeatureClick';
import AuthModal from '@/components/LandingPage/components/auth/AuthModal';

interface CustomMotionProps extends MotionProps {
  className: string;
}

const TermsOfUsePage = () => {
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authModalInitialTab, setAuthModalInitialTab] = useState('login');
    const selectedPlan = useState(null)[0];
    // Authcontext
    const { user, logout } = useAuthContext();

    const openAuthModal = (tab = 'login') => {
        setAuthModalInitialTab(tab);
        setIsAuthModalOpen(true);
    };

    
    const MotionDiv = motion<CustomMotionProps>('div');

  return (
    <div className="dark-bg-cilada text-foreground min-h-screen flex flex-col">
      <Header currentUser={user} handleSignOut={logout} openAuthModal={openAuthModal}/>
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <AuthModal
                    isOpen={isAuthModalOpen}
                    onOpenChange={setIsAuthModalOpen}
                    initialTab={authModalInitialTab}
                    selectedPlan={selectedPlan}
                />
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="max-w-4xl mx-auto bg-neutral-850 p-8 sm:p-12 rounded-2xl shadow-2xl"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-6 text-center">
            Termos de Uso
          </h1>
          <p className="text-sm text-gray-400 mb-8 text-center">
            Última atualização: 20 de junho de 2025
          </p>

          <div className="space-y-6 text-gray-300 prose prose-invert max-w-none">
            <p>
              Bem-vindo ao &quot;É Cilada, Bot!&quot;. Estes termos e condições descrevem as regras e regulamentos para o uso do nosso serviço. Ao acessar ou usar nosso serviço, você concorda em cumprir estes termos. Se você não concordar com qualquer parte dos termos, não poderá acessar o serviço.
            </p>

            <h2 className="text-xl font-semibold text-secondary pt-4">1. Aceitação dos Termos</h2>
            <p>
              Ao utilizar o &quot;É Cilada, Bot!&quot;, você confirma que leu, entendeu e concorda em ficar vinculado a estes Termos de Uso. Reservamo-nos o direito de modificar estes termos a qualquer momento.
            </p>

            <h2 className="text-xl font-semibold text-secondary pt-4">2. Descrição do Serviço</h2>
            <p>
              O &quot;É Cilada, Bot!&quot; é um agente de inteligência artificial para o Telegram que verifica a segurança de links, a reputação de vendedores em plataformas como o Reclame Aqui e a autenticidade de sites oficiais. O serviço visa proteger os usuários contra fraudes e golpes online.
            </p>

            <h2 className="text-xl font-semibold text-secondary pt-4">3. Uso do Serviço</h2>
            <p>
              Você concorda em usar o serviço apenas para fins legais e de acordo com estes Termos. Você não deve usar o serviço de forma que possa danificar, desabilitar ou sobrecarregar nossos servidores ou redes. A automação de consultas em massa sem permissão explícita é estritamente proibida.
            </p>

            <h2 className="text-xl font-semibold text-secondary pt-4">4. Contas de Usuário</h2>
            <p>
              Para acessar certas funcionalidades, você pode precisar se registrar e criar uma conta. Você é responsável por manter a confidencialidade de sua conta e senha e por todas as atividades que ocorrem sob sua conta.
            </p>

            <h2 className="text-xl font-semibold text-secondary pt-4">5. Propriedade Intelectual</h2>
            <p>
              O Serviço e seu conteúdo original, recursos e funcionalidades são e permanecerão propriedade exclusiva do &quot;É Cilada, Bot!&quot; e seus licenciadores. O serviço é protegido por direitos autorais, marcas registradas e outras leis.
            </p>

            <h2 className="text-xl font-semibold text-secondary pt-4">6. Limitação de Responsabilidade</h2>
            <p>
              O &quot;É Cilada, Bot!&quot; fornece informações para auxiliar na tomada de decisão, mas não garante 100% de precisão. As verificações são baseadas em dados públicos e algoritmos. Em nenhuma circunstância seremos responsáveis por quaisquer perdas ou danos diretos ou indiretos resultantes do uso ou da incapacidade de usar nosso serviço. A decisão final de compra ou interação com um link é de total responsabilidade do usuário.
            </p>

            <h2 className="text-xl font-semibold text-secondary pt-4">7. Modificações nos Termos</h2>
            <p>
              Reservamo-nos o direito, a nosso exclusivo critério, de modificar ou substituir estes Termos a qualquer momento. Notificaremos sobre quaisquer alterações, atualizando a data da &quot;Última atualização&quot; destes Termos.
            </p>

            <h2 className="text-xl font-semibold text-secondary pt-4">8. Contato</h2>
            <p>
              Se você tiver alguma dúvida sobre estes Termos, entre em contato conosco através da página de feedback ou suporte em seu dashboard.
            </p>
          </div>
        </MotionDiv>
      </main>
      <Footer handleFeatureClick={handleFeatureClick} />
    </div>
  );
};

export default TermsOfUsePage;