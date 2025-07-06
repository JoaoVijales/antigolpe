import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Link2, SearchCheck, ShieldQuestion, FileCheck2, RotateCcw, MessageSquare as MessageSquareWarning } from 'lucide-react';
import { usePixelObserver } from '@/lib/fpixel';
import { useTranslations } from 'next-intl';

const FeaturesSection = ({ cardVariants, staggerContainer, handleFeatureClick }) => {
    const ref = useRef(null);
    const t = useTranslations('FeaturesSection');

  const features = [
    {
      icon: <Link2 className="w-8 h-8" />,
      title: t('feature1_title'),
      description: t('feature1_description')
    },
    {
      icon: <SearchCheck className="w-8 h-8" />,
      title: t('feature2_title'),
      description: t('feature2_description')
    },
    {
      icon: <FileCheck2 className="w-8 h-8" />,
      title: t('feature3_title'),
      description: t('feature3_description')
    },
    {
      icon: <ShieldQuestion className="w-8 h-8" />,
      title: t('feature4_title'),
      description: t('feature4_description')
    },
    {
      icon: <RotateCcw className="w-8 h-8" />,
      title: t('feature5_title'),
      description: t('feature5_description')
    },
    {
      icon: <MessageSquareWarning className="w-8 h-8" />,
      title: t('feature6_title'),
      description: t('feature6_description')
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
            {t.rich('title', {
              defesa: (chunks) => <span className="gradient-text-cilada">{chunks}</span>,
            })}
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            {t('subtitle')}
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