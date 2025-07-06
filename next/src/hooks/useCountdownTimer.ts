'use client'
import { useEffect, useRef, useState } from 'react'
import { useIsMounted } from './useIsMounted'

interface UseCountdownTimerOptions {
  expiresAt: number;
}

export function useCountdownTimer({ expiresAt }: UseCountdownTimerOptions) {
  const isMounted = useIsMounted();
  
  // Verifica se expiresAt é válido (maior que 0)
  const isValidExpiry = expiresAt > 0;
  
  const [timeLeft, setTimeLeft] = useState(() => {
    if (!isValidExpiry) return 0;
    // No servidor, sempre retorna 0 para evitar diferenças de hidratação
    return 0;
  });
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isMounted) return;
    
    // Se expiresAt não for válido, não inicia o timer
    if (!isValidExpiry) {
      setTimeLeft(0);
      return;
    }

    const update = () => {
      const diff = Math.max(0, expiresAt - Date.now());
      setTimeLeft(diff);
    };

    // Calcula o tempo inicial apenas no cliente
    update(); 

    timerRef.current = setInterval(update, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [expiresAt, isValidExpiry, isMounted]);

  const minutes = Math.floor(timeLeft / 1000 / 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  return {
    minutes,
    seconds,
    isExpired: timeLeft <= 0,
  };
}
