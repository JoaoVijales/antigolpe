'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';


import { useAuthContext } from '@/context/AuthContext';

interface SelectedPlan {
  name: string;
  price: string;
  features: string[];
}

export default function CheckoutPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthContext();
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlan | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/');
      return;
    }

    const storedPlan = localStorage.getItem('selectedPlan');
    if (!storedPlan) {
      router.push('/dashboard');
      return;
    }

    setSelectedPlan(JSON.parse(storedPlan));
    setLoading(false);
  }, [isAuthenticated, router]);

  if (loading) {
    return <div>Carregando...</div>;
  }

  if (!selectedPlan) {
    return null;
  }

  return (
    <main>

    </main>
  );
} 