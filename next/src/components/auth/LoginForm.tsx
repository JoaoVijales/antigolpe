import { useState } from 'react';
import styles from './AuthForm.module.css';

interface LoginFormProps {
  onSubmit: (data: { email: string; password: string }) => void;
  onShowSignup: () => void;
  errors?: {
    email?: string;
    password?: string;
    global?: string;
  };
}

export function LoginForm({ onSubmit, onShowSignup, errors = {} }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ email, password });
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

      <div className={styles.formGroup}>
        <label htmlFor="password">Senha</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
        />
        {errors.password && (
          <div className={styles.formError}>{errors.password}</div>
        )}
      </div>

      <div className={styles.formActions}>
        <button type="submit" className={styles.submitBtn}>
          Entrar
        </button>
      </div>

      <p className={styles.loginLink}>
        Não tem uma conta?{' '}
        <a href="#" onClick={onShowSignup}>
          Criar conta
        </a>
      </p>
    </form>
  );
} 