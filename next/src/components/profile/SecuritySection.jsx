import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Lock, CreditCard } from 'lucide-react';

const SecuritySection = ({ handleFeatureClick }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="bg-neutral-850 p-8 rounded-xl shadow-xl"
    >
      <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
        <Lock className="w-6 h-6 mr-3 text-primary" />
        Segurança e Assinatura
      </h3>
      <div className="space-y-4">
        <Button 
          variant="outline" 
          className="w-full justify-start p-4 text-md bg-neutral-800 border-neutral-700 hover:bg-neutral-750 hover:border-primary text-gray-200"
          onClick={() => handleFeatureClick("Alterar Senha")}
        >
          <Lock className="w-5 h-5 mr-3" />
          Alterar Senha
        </Button>
        <Button 
          variant="outline" 
          className="w-full justify-start p-4 text-md bg-neutral-800 border-neutral-700 hover:bg-neutral-750 hover:border-primary text-gray-200"
          onClick={() => handleFeatureClick("Gerenciar Assinatura")}
        >
          <CreditCard className="w-5 h-5 mr-3" />
          Gerenciar Assinatura
        </Button>
      </div>
      <p className="text-sm text-gray-500 mt-4">
        Mantenha sua conta segura alterando sua senha regularmente. Gerencie os detalhes do seu plano e pagamentos na seção de assinatura.
      </p>
    </motion.div>
  );
};

export default SecuritySection;