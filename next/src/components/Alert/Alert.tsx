import React from 'react';
import styles from './Alert.module.css';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info'; // Assumindo tipos comuns de alerta
  message: string;
}

export const Alert: React.FC<AlertProps> = ({ type, message }) => {
  return (
    <div className={`${styles.alert} ${styles[type]}`}>
      {/* TODO: Migrar a lógica de inclusão do ícone SVG (View::svg('icon-' . $type)) */}
      <span>{message}</span>
    </div>
  );
}; 