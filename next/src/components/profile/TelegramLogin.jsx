'use client';
import { useEffect, useRef, useState } from 'react';

export default function TelegramLogin({ setTelegramUser }) {
  const wrapper = useRef(null);
  const mountedRef = useRef(true);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    mountedRef.current = true;

    //console.log('[TelegramLogin] Iniciando configuração do widget');

    // Callback global exigido pelo Telegram
    window.onTelegramAuth = (user) => {
      //console.log('[TelegramLogin] ✅ CALLBACK EXECUTADO! Usuário:', user);

      if (!mountedRef.current) {
        //console.log('[TelegramLogin] Componente desmontado, ignorando callback');
        return;
      }

      if (!user || !user.id) {
        //console.error('[TelegramLogin] ❌ Usuário inválido recebido:', user);
        return;
      }

      setTelegramUser(user);
    };

    // Fallback: escutar mensagens do iframe (mais confiável em ambientes Next.js)
    const handleMessage = (event) => {
      if (event.origin !== 'https://oauth.telegram.org') return;

      if (event.data?.event === 'auth_user') {
        //console.log('[TelegramLogin] 📨 postMessage recebido:', event.data);
        setTelegramUser(event.data.user);
      }
    };

    window.addEventListener('message', handleMessage);

    // Carrega o script do Telegram
    const loadTelegramScript = () => {
      if (!wrapper.current) {
        //console.log('[TelegramLogin] ❌ Wrapper não encontrado');
        return;
      }

      //console.log('[TelegramLogin] Iniciando carregamento do script');

      // Remove script anterior, se houver
      const existingScript = document.querySelector('script[src*="telegram-widget.js"]');
      if (existingScript) {
        existingScript.remove();
      }

      wrapper.current.innerHTML = '';

      const script = document.createElement('script');
      script.src = 'https://telegram.org/js/telegram-widget.js?22';
      script.async = true;
      script.setAttribute('data-telegram-login', 'ECiladaBot');
      script.setAttribute('data-size', 'large');
      script.setAttribute('data-userpic', 'false');
      script.setAttribute('data-request-access', 'write');
      script.setAttribute('data-onauth', 'window.onTelegramAuth(user)');

      script.onload = () => {
        //console.log('[TelegramLogin] ✅ Script carregado com sucesso');
        setScriptLoaded(true);

        // Verifica se o widget foi renderizado
        setTimeout(() => {
          //const widget = wrapper.current?.querySelector('iframe');
          //console.log('[TelegramLogin] Widget renderizado:', !!widget);
          if (widget) {
            //console.log('[TelegramLogin] Widget iframe src:', widget.src);
          }
        }, 1000);
      };

      script.onerror = (error) => {
        //console.error('[TelegramLogin] ❌ Erro ao carregar script:', error);
        setScriptLoaded(false);
      };

      wrapper.current.appendChild(script);
    };

    const timer = setTimeout(() => {
      loadTelegramScript();
    }, 100);

    return () => {
      //console.log('[TelegramLogin] Componente desmontando...');
      mountedRef.current = false;
      clearTimeout(timer);

      delete window.onTelegramAuth;

      if (wrapper.current) {
        wrapper.current.innerHTML = '';
      }

      window.removeEventListener('message', handleMessage);
    };
  }, [setTelegramUser]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div ref={wrapper} className="flex justify-center" />
      {!scriptLoaded && (
        <div className="text-sm text-gray-400">
          Carregando botão do Telegram...
        </div>
      )}
    </div>
  );
}
