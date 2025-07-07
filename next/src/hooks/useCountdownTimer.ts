'use client'
import { useEffect, useRef, useState } from 'react'

interface UseCountdownTimerOptions {
  expiresAt: number;
}

export function useCountdownTimer({ expiresAt }: UseCountdownTimerOptions) {
  const [timeLeft, setTimeLeft] = useState(() => Math.max(0, expiresAt - Date.now()));
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, expiresAt - Date.now());
      setTimeLeft(diff);
      
    };

    update(); 

    timerRef.current = setInterval(update, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [expiresAt]);

  const minutes = Math.floor(timeLeft / 1000 / 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  return {
    minutes,
    seconds,
    isExpired: timeLeft <= 0,
  };
}
