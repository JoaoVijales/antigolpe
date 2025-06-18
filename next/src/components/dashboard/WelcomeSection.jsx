import React from 'react';
import { motion } from 'framer-motion';

const WelcomeSection = ({ userName }) => {
  return (
    <motion.div 
      className="mb-8 p-6 bg-gradient-to-r from-primary/20 via-neutral-800 to-secondary/20 rounded-xl shadow-lg"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <h1 className="text-3xl md:text-4xl font-bold text-white">Bem-vindo(a) de volta, <span className="gradient-text-cilada">{userName}!</span></h1>
      <p className="text-gray-300 mt-2 text-lg">Gerencie sua conta e acompanhe suas atividades de segurança.</p>
    </motion.div>
  );
};

export default WelcomeSection;