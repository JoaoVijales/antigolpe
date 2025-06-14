import { ReactNode } from 'react';
import Image from 'next/image';
import styles from './AuthPopup.module.css';

interface AuthPopupProps {
  id: string;
  title: string;
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  onGoogleClick: () => void;
}

export function AuthPopup({
  id,
  title,
  isOpen,
  onClose,
  children,
  onGoogleClick
}: AuthPopupProps) {
  if (!isOpen) return null;

  return (
    <div className={`${styles.popup} ${isOpen ? styles.active : ''}`}>
      <div className={styles.popupContent}>
        <button 
          className={styles.closePopup} 
          onClick={onClose}
          aria-label="Fechar popup"
        >
          &times;
        </button>
        <h2 className={styles.popupTitle}>{title}</h2>
        
        <button 
          className={styles.googleBtn} 
          onClick={onGoogleClick}
          id={`google-${id}`}
        >
          <Image 
            src="/logo.png" 
            alt="Logo" 
            width={100} 
            height={100} 
            className={styles.googleIcon}
          />
          <span>Continuar com o Google</span>
        </button>

        <div className={styles.divider}>
          <span>Ou</span>
        </div>

        {children}
      </div>
    </div>
  );
}