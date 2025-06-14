'use client';

import React, { useEffect, useState } from 'react';
import styles from './FeedbackContent.module.css';

interface FeedbackContentProps {
  onSubmit: (data: { type: string; message: string }) => Promise<void>;
}

export const FeedbackContent: React.FC<FeedbackContentProps> = ({ onSubmit }) => {
  const [type, setType] = useState('sugestao');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await onSubmit({ type, message });
      setSuccess('Feedback enviado com sucesso!');
      setMessage('');
    } catch (err) {
      setError('Erro ao enviar feedback. Tente novamente.');
      console.error('Erro ao enviar feedback:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (type !== "") {
        document.getElementById('type')?.style.setProperty('border', '1px solid #ccc');
    }
  }, [type]);

  return (
    <div className={styles.feedbackContent}>
      <div className={styles.feedbackHeader}>
        <h2>Envie seu Feedback</h2>
        <p>Ajude-nos a melhorar o AntiGolpe com suas sugestões, comentários e dúvidas</p>
      </div>

      {error && <div className={styles.error}>{error}</div>}
      {success && <div className={styles.success}>{success}</div>}

      <form onSubmit={handleSubmit} className={styles.feedbackForm}>
        <div className={styles.formGroup}>
          <label htmlFor="type">Tipo de Feedback</label>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={styles.select}
            required
            defaultValue={""}
            
          >
            <option value="">Selecione uma opção</option>
            <option value="ajuda">Ajuda</option>
            <option value="sugestao">Sugestão</option>
            <option value="problema">Problema</option>
            <option value="elogio">Elogio</option>
            <option value="outro">Outro</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="message">Mensagem</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={styles.textarea}
            placeholder="Digite sua mensagem aqui..."
            required
            rows={5}
          />
        </div>

        <div className={styles.formActions}>
          <button
            type="submit"
            className={styles.submitButton}
            disabled={loading}
          >
            {loading ? 'Enviando...' : 'Enviar Feedback'}
          </button>
        </div>
      </form>

      <div className={styles.feedbackInfo}>
        <h3>Por que seu feedback é importante?</h3>
        <div className={styles.infoGrid}>
          <div className={styles.infoCard}>
            <span className={styles.infoIcon}>💡</span>
            <h4>Melhorias Constantes</h4>
            <p>Sua opinião nos ajuda a identificar pontos de melhoria no sistema</p>
          </div>

          <div className={styles.infoCard}>
            <span className={styles.infoIcon}>🔍</span>
            <h4>Qualidade do Serviço</h4>
            <p>Garantimos que cada feedback é analisado pela nossa equipe</p>
          </div>

          <div className={styles.infoCard}>
            <span className={styles.infoIcon}>🚀</span>
            <h4>Inovação</h4>
            <p>Suas ideias podem inspirar novas funcionalidades</p>
          </div>
        </div>
      </div>
    </div>
  );
}; 