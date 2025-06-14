import React, { forwardRef, use } from 'react';
import styles from './Features.module.css';
import FeatureCard from './FeatureCard';

interface FeatureData {
  icon: string;
  title: string;
  description?: string;
  img_class?: string;
  title_class?: string;
  animation: 'left' | 'right' | 'top' | 'bottom';
}

interface FeaturesProps {
  features: FeatureData[];
}



const Features = forwardRef<HTMLElement, FeaturesProps>(({ features }, ref) => {
  return (
    <section 
      ref={ref}
      id="recursos" 
      className={styles.features} 
      aria-labelledby="recursos-title"
    >
      <h2 id="recursos-title" className={styles.title}>Principais Recursos</h2>
      <div className={styles.featuresGrid}>
        <div className={styles.gridRowA}>
            {features.slice(0, 3).map((feature, index) => (
            <FeatureCard
                key={index}
                iconSrc={feature.icon}
                iconClass={feature.img_class}
                title={feature.title}
                titleClass={feature.title_class}
                description={feature.description}
                animation={feature.animation}
            />
            ))}
        </div>
        <div className={styles.gridRowB}>
          {features.slice(3, 5).map((feature, index) => (
            <FeatureCard
              key={index}
              iconSrc={feature.icon}
              iconClass={feature.img_class}
              title={feature.title}
              titleClass={feature.title_class}
              description={feature.description}
              animation={feature.animation}
            />
          ))}
        </div>
      </div>
    </section>
  );
});

Features.displayName = 'Features';

export default Features; 