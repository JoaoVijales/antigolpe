import React, { use, useEffect } from 'react';
import Image from 'next/image';
import styles from './FeatureCard.module.css';

interface FeatureCardProps {
  iconSrc: string;
  iconClass?: string;
  title: string;
  titleClass?: string;
  description?: string;
  animation: 'left' | 'right' | 'top' | 'bottom';
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  iconSrc,
  iconClass,
  title,
  titleClass,
  description,
  animation
}) => {
    useEffect(() => {
    // animate with scroll and intersection observer for all feature cards
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add(styles.animate);
        } else {
          entry.target.classList.remove(styles.animate);
        }
      });
    }, {
      threshold: 0.1
    });
    const elements = document.querySelectorAll(`.${styles.featureCard}`);
    elements.forEach(element => {
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
    };
  }, [animation, iconSrc, title, description]);

  return (
    <article
      className={`${styles.featureCard} ${styles[`animate${animation.charAt(0).toUpperCase() + animation.slice(1)}`]}`}
      data-animate={animation}
    >
      <div className={`${styles.iconContainer} ${iconClass || ''}`}>
        <Image
          src={iconSrc}
          alt={`${title} icon`}
          width={32}
          height={32}
          className={styles.icon}
        />
      </div>
      <h3 className={`${styles.featureTitle} ${titleClass || ''}`}>{title}</h3>
      {description && <p className={styles.featureDescription}>{description}</p>}
    </article>
  );
};

export default FeatureCard; 