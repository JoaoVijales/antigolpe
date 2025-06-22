'use client';
import { useEffect, useRef } from 'react';

export default function TelegramLogin({ setTelegramUser }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(true); // 👈 flag de montagem

  useEffect(() => {
    mountedRef.current = true;

    if (!wrapper.current) return;

    window.onTelegramAuth = (user) => {
      if (!mountedRef.current) return; // não atualiza se desmontado
      console.log('[TelegramLogin] Usuário autenticado:', user);
      setTelegramUser(user);
    };

    requestAnimationFrame(() => {
      if (!wrapper.current) return;

      const script = document.createElement('script');
      script.src = 'https://telegram.org/js/telegram-widget.js?22';
      script.async = true;
      script.setAttribute('data-telegram-login', 'ECiladaBot');
      script.setAttribute('data-size', 'large');
      script.setAttribute('data-onauth', 'onTelegramAuth');
      script.setAttribute('data-request-access', 'write');

      wrapper.current.innerHTML = '';
      wrapper.current.appendChild(script);
    });

    return () => {
      mountedRef.current = false;
      delete window.onTelegramAuth;
      if (wrapper.current) {
        wrapper.current.innerHTML = '';
      }
    };
  }, [setTelegramUser]);

  return <div ref={wrapper}></div>;
}
