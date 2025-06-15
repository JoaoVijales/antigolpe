'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@/context/AuthContext';
import { DashboardHeader } from '@/components/DashboardHeader/DashboardHeader';
import { DashboardContent } from '@/components/Dashboard/DashboardContent';

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading } = useAuthContext();
  const [userName, setUserName] = useState('');

//   useEffect(() => {
//     if (!loading && !user) {
//       router.push('/login');
//     } else if (user) {
//       setUserName(user.displayName || user.email || 'Usuário');
//     }
//   }, [user, loading, router]);

//   if (loading) {
//     return <div>Carregando...</div>;
//   }

//   if (!user) {
//     return null;
//   }

  return (
    <div>
      <DashboardHeader userName={userName} />
      <DashboardContent />
    </div>
  );
}