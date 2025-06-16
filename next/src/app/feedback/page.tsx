'use client';

import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardHeader } from '@/components/DashboardHeader/DashboardHeader';
import { FeedbackContent } from '@/components/Feedback/FeedbackContent';
import styles from './page.module.css';

export default function FeedbackPage() {
  const router = useRouter();
  const user = useMemo(
    () => ({
      displayName: 'John Doe',
      email: 'john.doe@example.com',
      photoURL: 'https://example.com/photo.jpg',
    }),
    []
  );
  const loading = false;

  useEffect(() => {
    if (!loading && !user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  const handleFeedbackSubmit = async (data: { type: string; message: string }): Promise<void> => {
    try {
      // TODO: Implementar integração com backend
      console.log('Feedback enviado:', data);
    } catch (error) {
      console.error('Erro ao enviar feedback:', error);
    }
  };

  if (loading) {
    return <div>Carregando...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className={styles.container}>
      <DashboardHeader userName={user.displayName || user.email || undefined} />
      <main className={styles.main}>
        <FeedbackContent onSubmit={handleFeedbackSubmit} />
      </main>
    </div>
  );
}