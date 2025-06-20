'use client';
import { useEffect, useRef } from 'react';

export default function TelegramLogin({ onAuth }) {
  const wrapper = useRef(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://telegram.org/js/telegram-widget.js?22';
    script.async = true;
    script.setAttribute('data-telegram-login', 'ECiladaBot');
    script.setAttribute('data-size', 'large');
    script.setAttribute('data-onauth', 'onTelegramAuth');
    wrapper.current.appendChild(script);

    window.onTelegramAuth = user => {
      onAuth(user);
    };
  }, [onAuth]);

  return <div ref={wrapper}></div>;
}
