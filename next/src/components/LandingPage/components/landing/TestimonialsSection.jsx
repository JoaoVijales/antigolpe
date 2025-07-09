import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { usePixelObserver } from '@/lib/fpixel';
import { useTranslations } from 'next-intl';

const TestimonialsSection = ({ cardVariants, staggerContainer }) => {
    const ref = useRef(null);
    const t = useTranslations('TestimonialsSection');

  const testimonials = [
    {
      name: t('testimonial1_name'),
      role: t('testimonial1_role'),
      url: "/images/user2.png",
      avatar: "Happy user Juliana P. using her phone",
      content: t('testimonial1_content')
    },
    {
      name: t('testimonial2_name'),
      role: t('testimonial2_role'),
      url: "/images/user3.png",
      avatar: "Satisfied customer Ricardo F. on his laptop",
      content: t('testimonial2_content')
    },
    {
      name: t('testimonial3_name'),
      url: "/images/user1.png",
      role: t('testimonial3_role'),
      avatar: "Concerned mother Fernanda M. looking at a tablet",
      content: t('testimonial3_content')
    }
  ];

  usePixelObserver(ref, 'view_testimonials', {
    origin: 'landing_page',
  });
  return (
    <section id="testimonials" className="py-20 overflow-hidden">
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
                confia: (chunks) => <span className="gradient-text-cilada">{chunks}</span>,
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
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-effect-cilada p-8 rounded-2xl"
              whileHover={{ scale: 1.04, y: -7, transition: { duration: 0.25, ease: "circOut" } }}
            >
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-secondary fill-current" />
                ))}
              </div>
              
              <p className="text-gray-300 mb-6 italic">"{testimonial.content}"</p>
              
              <div className="flex items-center">
                <img 
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                  alt={`Foto de ${testimonial.name}`}
                 src={testimonial.url} />
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-gray-400 text-sm">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;