
import React, { lazy, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/LandingPage/components/ui/button';
import { ArrowRight, MessageCircle as MessageCircleQuestion } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { usePixelObserver } from '@/lib/fpixel';
import { useTranslations } from 'next-intl';

const CtaSection = ({ fadeInUp }) => {
    const route = useRouter();
    const botUrl = 'https://wa.me/554892255258';
    const suportUrl = 'https://wa.me/5548988699159'
    const ref = useRef(null);
    const t = useTranslations('CtaSection');

    const handleClick = (label, url) => {
      window.gtag('event', 'click_botao', {
        event_category: 'Interacao',
        event_label: label,
      });
      if (typeof window !== 'undefined' && window.fbq) {
          window.fbq('trackCustom', label, {
              origin: 'cta_section',
          });
      }
      route.push(url)
  };

  useEffect(() => {
      window.gtag('event', 'view_cta', {
          event_category: 'Interacao',
          event_label: 'view_cta',
      });
      
  }, [])

  usePixelObserver(ref, 'view_cta', {
      origin: 'cta_section',
  });

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          className="glass-effect-cilada rounded-3xl p-12 text-center tech-blue-glow"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            {t.rich('title', {
                ciladas: (chunks) => <span className="text-secondary">{chunks}</span>,
            })}
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={()=> handleClick(
                url=botUrl,
                label="botao_ctasection_telegram"
              )}
              className="bg-secondary hover:bg-yellow-500 text-background text-lg px-8 py-4"
            >
              {t('addToTelegram')}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={()=> handleClick(
                url=suportUrl,
                label="Botao_ctasection_suporte"
              )}
              className="text-lg px-8 py-4 glass-effect-cilada border-primary text-primary hover:bg-primary/10"
            >
              {t('stillHaveDoubts')}
              <MessageCircleQuestion className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;
