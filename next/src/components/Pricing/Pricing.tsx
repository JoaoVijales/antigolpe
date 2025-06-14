import React, { forwardRef } from 'react';
import { useRouter } from 'next/navigation';
import styles from './Pricing.module.css';
import { Button } from '../Button/Button';

const plans = [
  {
    name: 'Básico',
    price: '47,90',
    features: [
      'Analize limitada: 5/mes',
      'Sem prioridade de tempo'
    ],
    buttonText: 'Começar Agora',
    stripeUrl: 'https://buy.stripe.com/6oU5kCdM5gsceHh0lz9MY00'
  },
  {
    name: 'Profissional',
    price: '157,90',
    features: [
      'Analize ilimitada',
      'Prioridade de tempo',
      'Acesso antecipado e gratuito a novas funcionalidades',
      'Até 3 contas diferentes'
    ],
    buttonText: 'Começar Agora',
    stripeUrl: 'https://buy.stripe.com/6oU8wOazT4JufLl0lz9MY01'
  },
  {
    name: 'Empresarial',
    price: '197,90',
    features: [
      'Tudo do Plano Profissional',
      'Personalize conforme sua necessidade',
      'Multiplos acessos para sua equipe'
    ],
    buttonText: 'Entrar em Contato',
    isCustom: true
  }
];

interface PricingProps {}

const Pricing = forwardRef<HTMLElement, PricingProps>((props, ref) => {
  const router = useRouter();

  const handlePlanSelection = (planName: string, stripeUrl?: string) => {
    const uid = localStorage.getItem('uid');

    if (!uid) {
      console.log('Usuário não autenticado. Redirecionando para login/cadastro.');
      router.push('/');
      return;
    }

    if (stripeUrl) {
      console.log(`Redirecionando para Stripe Checkout para o plano ${planName}`);
      window.location.href = `${stripeUrl}?client_reference_id=${uid}`;
    } else {
      console.log(`Plano ${planName} selecionado. Lógica customizada ou contato.`);
    }
  };

  return (
    <section 
      ref={ref}
      id="precos" 
      className={styles.pricing}
    >
      <h2 className={styles.title}>Planos e Preços</h2>
      <div className={styles.plans}>
        {plans.map((plan, index) => (
          <div key={index} className={styles.planCard}>
            <h3 className={styles.planName}>{plan.name}</h3>
            <div className={styles.priceContainer}>
              {plan.isCustom && (
                <div className={styles.customLabel}>apartir de:</div>
              )}
              <div className={styles.price}>
                <span className={styles.currency}>R$</span>
                <span className={styles.value}>{plan.price}</span>
              </div>
            </div>
            <ul className={styles.features}>
              {plan.features.map((feature, idx) => (
                <li key={idx} className={styles.feature}>{feature}</li>
              ))}
            </ul>
            <Button
              className={styles.button}
              onClick={() => handlePlanSelection(plan.name, plan.stripeUrl)}
              disabled={plan.isCustom && !plan.stripeUrl}
            >
              {plan.buttonText}
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
});

Pricing.displayName = 'Pricing';

export default Pricing; 