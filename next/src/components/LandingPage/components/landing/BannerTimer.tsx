'use client'
import { useCountdownTimer } from '@/hooks/useCountdownTimer';
import { useEffect, useState } from 'react';

const STORAGE_KEY = 'promo_expires_at';
const DURATION_MS = 30 * 60 * 1000; // 15 minutos

export default function BannerTimer() {
  const [expiresAt, setExpiresAt] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const now = Date.now();
    const stored = localStorage.getItem(STORAGE_KEY);
    let parsedExpires = stored ? parseInt(stored, 10) : null;

    if (!parsedExpires || isNaN(parsedExpires) || parsedExpires <= now) {
      parsedExpires = now + DURATION_MS;
      localStorage.setItem(STORAGE_KEY, String(parsedExpires));
    }

    setExpiresAt(parsedExpires);
  }, []);

  // Chama o hook SEMPRE, usando 0 ou outro fallback quando expiresAt ainda for null
  const { minutes, seconds, isExpired } = useCountdownTimer({
    expiresAt: expiresAt ?? 0,
  });

  useEffect(() => {
    if (expiresAt && !isExpired) {
      localStorage.setItem(STORAGE_KEY, String(expiresAt));
    }
  }, [expiresAt, isExpired]);

  if (expiresAt === null || isExpired) return null;

    const oferta ="Oferta relâmpago: ".toUpperCase()

  return (
    <div className="flex w-full items-center z-50 justify-between pb-4 px-6 text-center">
      <h2 className="text-red-500 text-[1rem] font-bold">{oferta}</h2>
      <p className=" text-red-400">
        <span className="text-2xl text-red-500 font-bold">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </span>
      </p>
    </div>
  );
}
