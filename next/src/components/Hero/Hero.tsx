import React, { forwardRef } from 'react';
import Image from 'next/image';
import styles from './Hero.module.css';

interface HeroProps {
  // Define props based on $heroData from older/views/components/sections/hero.php
  title: string;
  subtitle: string;
  imageSrc: string; // Path relative to public/
  imageAlt?: string; // Optional alt text
}

const Hero = forwardRef<HTMLElement, HeroProps>(({ title, subtitle, imageSrc, imageAlt }, ref) => {
  // TODO: Implement logic for the CTA button to open the signup popup
  const handleCtaClick = () => {
    console.log('Hero CTA clicked - should open signup popup');
    // This will trigger the logic handled by PopupHandler in the old code
    // In React, this will involve updating a state or using a Context API
  };

  return (
    <section 
      ref={ref}
      id="home"
      className={styles.containerHero} 
      aria-labelledby="hero-title"
    >
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 id="hero-title" className={styles.heroTitle}>
            {title}
          </h1>
          <p className={styles.text}>
            {subtitle}
          </p>
          <button 
            id="showSignup"

            aria-label="Começar a usar o AntiGolpe"
            onClick={handleCtaClick}
          >
            <span className={styles.buttonText}>Começar Agora</span>
          </button>
        </div>
        <div className={styles.heroImg}>
          <Image
            src={imageSrc}
            alt={imageAlt ?? 'Imagem Hero'}
            width={500}
            height={300}
            className={styles.whtspMockup}
          />
        </div>
      </div>
    </section>
  );
});

Hero.displayName = 'Hero';

export default Hero; 