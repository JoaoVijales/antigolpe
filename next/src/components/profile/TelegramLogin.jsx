'use client';
import { useEffect, useRef, useState } from 'react';

export default function TelegramLogin({ setTelegramUser }) {
  const wrapper = useRef(null);
  const mountedRef = useRef(true);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    mountedRef.current = true;

    console.log('[TelegramLogin] Iniciando configuração do widget');

    // Função para definir o callback
    const setupCallback = () => {
      // Limpar callback anterior
      if (window.onTelegramAuth) {
        delete window.onTelegramAuth;
      }

      // Definir o callback global
      window.onTelegramAuth = (user) => {
        console.log('[TelegramLogin]  CALLBACK EXECUTADO! Usuário:', user);
        
        if (!mountedRef.current) {
          console.log('[TelegramLogin] Componente desmontado, ignorando callback');
          return;
        }
        
        if (!user || !user.id) {
          console.error('[TelegramLogin] Usuário inválido recebido:', user);
          return;
        }

        console.log('[TelegramLogin] ✅ Usuário autenticado com sucesso:', user);
        setTelegramUser(user);
      };

      console.log('[TelegramLogin] Callback definido:', typeof window.onTelegramAuth);
    };

    // Definir callback imediatamente
    setupCallback();

    // Função para carregar o script do Telegram
    const loadTelegramScript = () => {
      if (!wrapper.current) {
        console.log('[TelegramLogin] ❌ Wrapper não encontrado');
        return;
      }

      console.log('[TelegramLogin] Iniciando carregamento do script');

      // Verificar se o script já existe
      const existingScript = document.querySelector('script[src*="telegram-widget.js"]');
      if (existingScript) {
        console.log('[TelegramLogin] Script do Telegram já existe, removendo...');
        existingScript.remove();
      }

      // Limpar conteúdo anterior
      wrapper.current.innerHTML = '';

      const script = document.createElement('script');
      script.src = 'https://telegram.org/js/telegram-widget.js?22';
      script.async = true;
      script.setAttribute('data-telegram-login', 'ECiladaBot');
      script.setAttribute('data-size', 'large');
      script.setAttribute('data-onauth', 'onTelegramAuth');
      script.setAttribute('data-request-access', 'write');

      script.onload = () => {
        console.log('[TelegramLogin] ✅ Script do Telegram carregado com sucesso');
        setScriptLoaded(true);
        
        // Redefinir callback após carregamento do script
        setupCallback();
        
        // Verificar se o widget foi renderizado
        setTimeout(() => {
          const widget = wrapper.current?.querySelector('iframe');
          console.log('[TelegramLogin] Widget renderizado:', !!widget);
          if (widget) {
            console.log('[TelegramLogin] Widget iframe src:', widget.src);
          }
        }, 1000);
      };

      script.onerror = (error) => {
        console.error('[TelegramLogin] ❌ Erro ao carregar script do Telegram:', error);
        setScriptLoaded(false);
      };

      wrapper.current.appendChild(script);
    };

    // Usar setTimeout para garantir que o DOM esteja pronto
    const timer = setTimeout(() => {
      loadTelegramScript();
    }, 100);

    return () => {
      console.log('[TelegramLogin] Componente desmontando...');
      mountedRef.current = false;
      clearTimeout(timer);
      
      // Limpar callback global
      if (window.onTelegramAuth) {
        delete window.onTelegramAuth;
      }
      
      // Limpar wrapper
      if (wrapper.current) {
        wrapper.current.innerHTML = '';
      }
    };
  }, [setTelegramUser]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div ref={wrapper} className="flex justify-center"></div>
      
      {!scriptLoaded && (
        <div className="text-sm text-gray-400">
          Carregando botão do Telegram...
        </div>
      )}
    </div>
  );
}
