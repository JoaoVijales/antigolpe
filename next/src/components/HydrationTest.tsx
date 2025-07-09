'use client'
import { useIsMounted } from '@/hooks/useIsMounted';
import { useEffect, useState } from 'react';

export default function HydrationTest() {
  const isMounted = useIsMounted();
  const [clientTime, setClientTime] = useState<string>('');

  useEffect(() => {
    if (isMounted) {
      setClientTime(new Date().toLocaleTimeString());
    }
  }, [isMounted]);

  return (
    <div className="p-4 bg-gray-100 rounded">
      <h3 className="font-bold mb-2">Teste de Hidratação</h3>
      <p>Mounted: {isMounted ? 'Sim' : 'Não'}</p>
      <p>Client Time: {clientTime || 'Carregando...'}</p>
      <p>Server Time: {new Date().toLocaleTimeString()}</p>
    </div>
  );
} 