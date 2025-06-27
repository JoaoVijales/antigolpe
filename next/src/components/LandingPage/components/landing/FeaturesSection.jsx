import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Link2, SearchCheck, ShieldQuestion, FileCheck2, RotateCcw, MessageSquare as MessageSquareWarning } from 'lucide-react';
import { usePixelObserver } from '@/lib/fpixel';

const FeaturesSection = ({ cardVariants, staggerContainer, handleFeatureClick }) => {
    const ref = useRef < HTMLDivElement > (null);

  const features = [
    {
      icon: <Link2 className="w-8 h-8" />,
      title: "Verificação de Links",
      description: "Envie qualquer link e o bot analisa em segundos, identificando phishing e malware."
    },
    {
      icon: <SearchCheck className="w-8 h-8" />,
      title: "Reputação (Reclame Aqui)",
      description: "Confira a reputação de lojas e produtos diretamente pelo Reclame Aqui, sem sair do Telegram."
    },
    {
      icon: <FileCheck2 className="w-8 h-8" />,
      title: "Checagem em Sites Oficiais",
      description: "Verificamos a autenticidade de promoções e produtos em sites oficiais para você."
    },
    {
      icon: <ShieldQuestion className="w-8 h-8" />,
      title: "Detecção de Golpes",
      description: "Nosso IA identifica padrões de golpes comuns em infoprodutos e ofertas enganosas."
    },
    {
      icon: <RotateCcw className="w-8 h-8" />,
      title: "Atualizações Constantes",
      description: "Nossa base de dados é atualizada continuamente para proteger contra novas ameaças."
    },
    {
      icon: <MessageSquareWarning className="w-8 h-8" />,
      title: "Alertas de Risco",
      description: "Receba alertas imediatos sobre links e ofertas de alto risco antes que você clique."
    }
  ];

  usePixelObserver(ref, 'view_features', {
    origem: 'landing_page',
  });

  return (
    <section id="features" className="py-20 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Sua <span className="gradient-text-cilada">defesa completa</span> contra ciladas
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Veja como o É Cilada, Bot te protege de forma simples e inteligente:
          </p>
        </motion.div>
        
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-effect-cilada p-8 rounded-2xl hover:tech-blue-glow transition-all duration-300 cursor-pointer"
              onClick={handleFeatureClick}
              whileHover={{ scale: 1.04, y: -7, transition: { duration: 0.25, ease: "circOut" } }}
            >
              <div className="text-primary mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;