"use client"
import React from 'react';
import { motion, MotionProps } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Send, CheckCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

interface CustomMotionProps extends MotionProps {
  className: string;
}

const SuccessPage = () => {
  const navigate = useRouter();
    const locale  = useLocale()
  
    
    const MotionDiv = motion<CustomMotionProps>('div');
  return (
    <div className="dark-bg-cilada text-foreground min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-6 text-center">
        <MotionDiv
          className="glass-effect-cilada rounded-3xl p-12 tech-blue-glow max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Pagamento <span className="text-secondary">Confirmado</span>!
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Sua assinatura foi ativada com sucesso. Agora falta pouco para você ter acesso a todos os recursos do seu plano. por favor conecte sua conta do WhatsApp ou Telegram.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => navigate.push(`/${locale}/dashboard`)}
              className="bg-primary hover:bg-blue-500 text-primary-foreground text-lg px-8 py-4"
            >
              Ir para o Dashboard
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate.push(`/${locale}/profile`)}
              className="text-lg px-8 py-4 glass-effect-cilada border-secondary text-secondary hover:bg-secondary/10"
            >
              Adicionar conta do WhatsApp ou Telegram
              <Send className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </MotionDiv>
      </div>
    </div>
  );
};

export default SuccessPage;