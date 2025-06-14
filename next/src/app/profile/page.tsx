'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@/context/AuthContext';
import { DashboardHeader } from '@/components/DashboardHeader/DashboardHeader';
import { ProfileContent } from '@/components/Profile/ProfileContent';

export default function ProfilePage() {
  const router = useRouter();
  // USAR O CONTEXTO DE AUTENTICAÇÃO
  //const { user, loading, updateProfile } = useAuthContext();
  const [userName, setUserName] = useState('');
  const user = {
    displayName: 'John Doe',
    email: 'john.doe@example.com',
    phoneNumber: '123-456-7890',
  };
  const loading = false; // Simulando que o carregamento já foi concluído
  const updateProfile = async (data: { displayName: string; phoneNumber: string }) => {
    // Implemente a lógica de atualização do perfil aqui
    // Por exemplo, você pode chamar uma API para atualizar os dados do usuário
    // e atualizar o estado local do componente
    return 
  };

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    } else if (user) {
      setUserName(user.displayName || user.email || 'Usuário');
    }
  }, [user, loading, router]);

  const handleUpdateProfile = async (data: { displayName: string; phoneNumber: string }) => {
    if (!user) return;
    await updateProfile(data);
  };

  if (loading) {
    return <div>Carregando...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div>
      <DashboardHeader userName={userName} />
      <ProfileContent
        user={{
          displayName: user.displayName,
          email: user.email,
          phoneNumber: user.phoneNumber,
        }}
        onUpdateProfile={handleUpdateProfile}
      />
    </div>
  );
} 