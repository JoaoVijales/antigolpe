import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { usePixelObserver } from '@/lib/fpixel';

const TestimonialsSection = ({ cardVariants, staggerContainer }) => {
    const ref = useRef < HTMLDivElement > (null);
  const testimonials = [
    {
      name: "Juliana P.",
      role: "Usuária Atenta",
      url: "/images/user2.png",
      avatar: "Happy user Juliana P. using her phone",
      content: "O É Cilada, Bot já me salvou de várias! Antes de clicar em qualquer link 'bom demais pra ser verdade', eu mando pra ele. Indispensável!"
    },
    {
      name: "Fernanda M.",
      role: "Usuária Atenta",
      url: "/images/user3.png",
      avatar: "Satisfied customer Ricardo F. on his laptop",
      content: "Uso sempre pra checar a reputação de lojas desconhecidas. A integração com o Reclame Aqui é genial. Muito mais segurança nas compras!"
    },
    {
      name: "Ricardo F.",
      url: "/images/user1.png",
      role: "Influencer",
      avatar: "Concerned mother Fernanda M. looking at a tablet",
      content: "Ensinei meus filhos a usarem o É Cilada, Bot. Agora fico mais tranquilo sabendo que eles têm uma ferramenta pra evitar golpes."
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
            Quem usa, <span className="gradient-text-cilada">confia</span> e recomenda
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Veja o que nossos usuários estão dizendo sobre o É Cilada, Bot:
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