import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Settings, HelpCircle } from 'lucide-react';
import { useLocale } from 'next-intl';


const QuickActions = ({ navigate, handleFeatureClick }) => {
  const locale  = useLocale()
  const actions = [
    { label: "Configurações", icon: <Settings className="w-5 h-5 mr-2" />, action: () => navigate(`/${locale}/profile`) },
    { label: "Suporte", icon: <HelpCircle className="w-5 h-5 mr-2" />, action: () => navigate(`/${locale}/feedback`) },
  ];

  return (
    <motion.div 
      className="mb-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <h2 className="text-xl font-semibold text-white mb-4">Ações Rápidas</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {actions.map((action, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
          >
            <Button 
              variant="outline" 
              className="w-full justify-start p-6 text-lg bg-neutral-800 border-neutral-700 hover:bg-neutral-750 hover:border-primary text-gray-200"
              onClick={action.action}
            >
              {action.icon}
              {action.label}
            </Button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default QuickActions;