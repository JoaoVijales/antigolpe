import React, { useState } from 'react';
import styles from './Footer.module.css';
import { contactService } from '@/services/contactService';

interface FeedbackPopupProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  isError: boolean;
}

const FeedbackPopup: React.FC<FeedbackPopupProps> = ({ isOpen, onClose, message, isError }) => {
  if (!isOpen) return null;

  return (
    <div className={`${styles.feedbackPopup} ${isOpen ? styles.active : ''}`}>
      <div className={styles.feedbackContent}>
        <div className={`${styles.feedbackIcon} ${isError ? styles.errorIcon : styles.successIcon}`}>
          {isError ? '✕' : '✓'}
        </div>
        <h3 className={styles.feedbackTitle}>
          {isError ? 'Erro' : 'Sucesso'}
        </h3>
        <p className={styles.feedbackText}>{message}</p>
        <button className={styles.feedbackClose} onClick={onClose}>
          ✕
        </button>
      </div>
    </div>
  );
};

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await contactService.sendContactEmail(email);
      setFeedbackMessage(response.message);
      setIsError(!response.success);
      setIsFeedbackOpen(true);
      
      if (response.success) {
        setEmail('');
      }
    } catch (error) {
      setFeedbackMessage('Ocorreu um erro ao enviar o email. Por favor, tente novamente.');
      setIsError(true);
      setIsFeedbackOpen(true);
    }
  };

  return (
    <footer id="contato" className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerContent}>
          <h2 className={styles.footerTitle}>Entre em Contato</h2>
          <div className={styles.contactContent}>
            <a href="mailto:contato@antigolpe.com.br" className={styles.email}>
              contato@antigolpe.com.br
            </a>
            <a href="tel:+5511999999999" className={styles.phone}>
              (11) 99999-9999
            </a>
          </div>
        </div>

        <div className={styles.footerContent}>
          <h2 className={styles.footerTitle}>Receba Novidades</h2>
          <p className={styles.footerText}>
            Cadastre-se para receber novidades e atualizações sobre o AntiGolpe.
          </p>
          <form className={styles.formContact} onSubmit={handleSubmit}>
            <input
              type="email"
              className={styles.inputEmail}
              placeholder="Seu melhor email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className={styles.contactButton}>
              Cadastrar
            </button>
          </form>
        </div>
      </div>

      <div className={styles.footerRights}>
        <p className={styles.rightsText}>
          © {new Date().getFullYear()} AntiGolpe. Todos os direitos reservados.
        </p>
      </div>

      <FeedbackPopup
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
        message={feedbackMessage}
        isError={isError}
      />
    </footer>
  );
};

export default Footer; 