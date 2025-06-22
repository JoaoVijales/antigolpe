'use client';
import { useEffect, useRef } from 'react';

export default function TelegramLogin({ setTelegramUser }) {
  const wrapper = useRef(null);

  useEffect(() => {
    // Define o callback global ANTES de adicionar o script
    window.onTelegramAuth = (user) => {
      console.log('[TelegramLogin] Usuário autenticado:', user);
      setTelegramUser(user);
    };

    const script = document.createElement('script');
    script.src = 'https://telegram.org/js/telegram-widget.js?22';
    script.async = true;
    script.setAttribute('data-telegram-login', 'ECiladaBot');
    script.setAttribute('data-size', 'large');
    script.setAttribute('data-onauth', 'onTelegramAuth');
    script.setAttribute('data-request-access', 'write');

    wrapper.current.appendChild(script);
    
    console.log('[TelegramLogin] Script carregado:', script);
    console.log('[TelegramLogin] Callback global:', window.onTelegramAuth);

    return () => {
      // Remove o callback global e limpa o wrapper ao desmontar
      delete window.onTelegramAuth;
      if (wrapper.current) {
        wrapper.current.innerHTML = '';
      }
    };
  }, [setTelegramUser]);

  return <div ref={wrapper}></div>;
}