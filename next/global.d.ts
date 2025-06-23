import 'react';

declare module 'framer-motion' {
  interface MotionProps {
    className?: string;
    style?: React.CSSProperties;
    children?: React.ReactNode;
  }
}

// Declarações para o Telegram Login Widget
declare global {
  interface Window {
    onTelegramAuth?: (user: TelegramUser) => void;
    fbq?: (...args: any[]) => void;
  }
}

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  auth_date: number;
  hash: string;
}