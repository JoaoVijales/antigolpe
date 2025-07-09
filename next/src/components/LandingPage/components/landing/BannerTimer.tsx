'use client'
import { useCountdownTimer } from '@/hooks/useCountdownTimer';
import { useIsMounted } from '@/hooks/useIsMounted';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

const STORAGE_KEY = 'promo_expires_at';
const DURATION_MS = 30 * 60 * 1000; // 30 minutos

export default function BannerTimer() {
  const [expiresAt, setExpiresAt] = useState<number | null>(null);
  const isMounted = useIsMounted();
  const t = useTranslations('BannerTimer');

  useEffect(() => {
    if (!isMounted) return;

    const now = Date.now();
    const stored = localStorage.getItem(STORAGE_KEY);
    let parsedExpires = stored ? parseInt(stored, 10) : null;

    if (!parsedExpires || isNaN(parsedExpires) || parsedExpires <= now) {
      parsedExpires = now + DURATION_MS;
      localStorage.setItem(STORAGE_KEY, String(parsedExpires));
    }

    setExpiresAt(parsedExpires);
  }, [isMounted]);

  // SEMPRE chama o hook, usando 0 como fallback quando expiresAt ainda for null
  // Isso garante que a ordem dos hooks seja consistente entre renderizações
  const { minutes, seconds, isExpired } = useCountdownTimer({
    expiresAt: expiresAt ?? 0,
  });

  useEffect(() => {
    if (isMounted && expiresAt && !isExpired) {
      localStorage.setItem(STORAGE_KEY, String(expiresAt));
    }
  }, [isMounted, expiresAt, isExpired]);

  // Não renderiza nada até o componente estar montado no cliente
  if (!isMounted) return null;
  
  // Só renderiza se expiresAt foi definido e o timer não expirou
  if (expiresAt === null || isExpired) return null;

  const oferta = t('text').toUpperCase();

  return (
    <div className="flex w-full items-center z-50 justify-between pb-4 px-6 text-center">
      <h2 className="text-red-500 text-[1rem] font-bold">{oferta}</h2>
      <p className="text-red-400">
        <span className="text-2xl text-red-500 font-bold">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </span>
      </p>
    </div>
  );
}
