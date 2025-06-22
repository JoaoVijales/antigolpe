'use client';
import { useEffect, useRef } from 'react';

export default function TelegramLogin({ setTelegramUser }) {
  const wrapper = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wrapper.current) return;

    window.onTelegramAuth = (user) => {
      console.log('[TelegramLogin] Usuário autenticado:', user);
      setTelegramUser(user);
    };

    // Espera o DOM montar para garantir que o ref existe
    requestAnimationFrame(() => {
      if (!wrapper.current) return;

      const script = document.createElement('script');
      script.src = 'https://telegram.org/js/telegram-widget.js?22';
      script.async = true;
      script.setAttribute('data-telegram-login', 'ECiladaBot');
      script.setAttribute('data-size', 'large');
      script.setAttribute('data-onauth', 'onTelegramAuth');
      script.setAttribute('data-request-access', 'write');

      wrapper.current.innerHTML = ''; // limpa qualquer script antigo
      wrapper.current.appendChild(script);

      console.log('[TelegramLogin] Script injetado com sucesso');
    });

    return () => {
      delete window.onTelegramAuth;
      if (wrapper.current) {
        wrapper.current.innerHTML = '';
      }
    };
  }, [setTelegramUser]);

  return <div ref={wrapper}></div>;
}