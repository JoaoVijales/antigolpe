import { useState } from 'react';
import styles from './AuthForm.module.css';

interface RegisterFormProps {
  onSubmit: (data: { email: string; password: string }) => void;
  onShowLogin: () => void;
  errors?: {
    email?: string;
    password?: string;
    global?: string;
  };
}

export function RegisterForm({ onSubmit, onShowLogin, errors = {} }: RegisterFormProps) {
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
          autoComplete="new-password"
        />
        {errors.password && (
          <div className={styles.formError}>{errors.password}</div>
        )}
      </div>

      <div className={styles.formActions}>
        <button type="submit" className={styles.submitBtn}>
          Criar conta
        </button>
      </div>

      <p className={styles.loginLink}>
        Já tem uma conta?{' '}
        <a href="#" onClick={onShowLogin}>
          Entrar
        </a>
      </p>
    </form>
  );
} 