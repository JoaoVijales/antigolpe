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

const PrivacyPolicyPage = () => {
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
            Política de Privacidade
          </h1>
          <p className="text-sm text-gray-400 mb-8 text-center">
            Última atualização: 20 de junho de 2025
          </p>

          <div className="space-y-6 text-gray-300 prose prose-invert max-w-none">
            <p>
              A sua privacidade é importante para nós. É política do &quot;É Cilada, Bot!&quot; respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no nosso serviço.
            </p>

            <h2 className="text-xl font-semibold text-secondary pt-4">1. Informações que Coletamos</h2>
            <p>
              Coletamos informações que você nos fornece diretamente, como quando você cria uma conta, se inscreve em um plano ou entra em contato com o suporte. Isso pode incluir seu nome, endereço de e-mail e informações de pagamento processadas por nossos parceiros. Também coletamos informações automaticamente quando você usa o serviço, como seu endereço IP e dados de uso.
            </p>

            <h2 className="text-xl font-semibold text-secondary pt-4">2. Como Usamos Suas Informações</h2>
            <p>
              Usamos as informações que coletamos para operar, manter e fornecer os recursos e a funcionalidade do serviço, para nos comunicarmos com você, para processar transações e para fins de segurança.
            </p>

            <h2 className="text-xl font-semibold text-secondary pt-4">3. Compartilhamento de Informações</h2>
            <p>
              Não compartilhamos suas informações pessoais com terceiros, exceto conforme descrito nesta política ou com o seu consentimento. Podemos compartilhar informações com fornecedores de serviços terceirizados que nos ajudam a operar nosso negócio (como processadores de pagamento e provedores de hospedagem), mas eles são obrigados a proteger suas informações.
            </p>

            <h2 className="text-xl font-semibold text-secondary pt-4">4. Segurança de Dados</h2>
            <p>
              Empregamos medidas de segurança padrão da indústria para proteger suas informações contra acesso não autorizado, alteração, divulgação ou destruição. No entanto, nenhum método de transmissão pela Internet ou método de armazenamento eletrônico é 100% seguro.
            </p>

            <h2 className="text-xl font-semibold text-secondary pt-4">5. Seus Direitos</h2>
            <p>
              Você tem o direito de acessar, corrigir ou excluir suas informações pessoais. Você pode gerenciar as informações da sua conta através do seu painel de perfil ou entrando em contato conosco diretamente.
            </p>

            <h2 className="text-xl font-semibold text-secondary pt-4">6. Cookies</h2>
            <p>
              Usamos cookies para ajudar a melhorar sua experiência em nosso site. Cookies são pequenos arquivos de dados armazenados em seu disco rígido ou na memória do dispositivo. Você pode instruir seu navegador a recusar todos os cookies ou a indicar quando um cookie está sendo enviado.
            </p>

            <h2 className="text-xl font-semibold text-secondary pt-4">7. Alterações a esta Política</h2>
            <p>
              Podemos atualizar nossa Política de Privacidade de tempos em tempos. Notificaremos você sobre quaisquer alterações, publicando a nova Política de Privacidade nesta página e atualizando a data da &quot;Última atualização&quot;.
            </p>
          </div>
        </MotionDiv>
      </main>
      <Footer handleFeatureClick={handleFeatureClick} />
    </div>
  );
};

export default PrivacyPolicyPage;