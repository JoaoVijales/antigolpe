import { useState } from 'react';
import styles from './AuthForm.module.css';

interface ForgotPasswordFormProps {
  onSubmit: (data: { email: string }) => void;
  onShowLogin: () => void;
  errors?: {
    email?: string;
    global?: string;
  };
}

export function ForgotPasswordForm({ onSubmit, onShowLogin, errors = {} }: ForgotPasswordFormProps) {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ email });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      {errors.global && (
        <div className={styles.alert}>{errors.global}</div>
      )}

      <div className={styles.formGroup}>
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />
        {errors.email && (
          <div className={styles.formError}>{errors.email}</div>
        )}
      </div>

      <div className={styles.formActions}>
        <button type="submit" className={styles.submitBtn}>
          Recuperar senha
        </button>
      </div>

      <p className={styles.loginLink}>
        Lembrou sua senha?{' '}
        <a href="#" onClick={onShowLogin}>
          Voltar para o login
        </a>
      </p>
    </form>
  );
} 