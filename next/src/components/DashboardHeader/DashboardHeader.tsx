import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@/context/AuthContext';
import styles from './DashboardHeader.module.css';

interface DashboardHeaderProps {
  userName?: string;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({ userName }) => {
  const router = useRouter();
//   const { logout } = useAuthContext();

//   const handleLogout = async () => {
//     try {
//       await logout();
//       router.push('/');
//     } catch (error) {
//       console.error('Erro ao fazer logout:', error);
//     }
//   };210

  return (
    <header className={styles.header}>
      <nav className={styles.menu} role="navigation" aria-label="Menu do Dashboard">
        <div className={styles.menuLogo}>
          <Image
            // Use the correct relative path for the image in public/
            src="/images/logo-icon0.png"
            alt="AntiGolpe Logo"
            width={48}
            height={52}
            // Use styles.logoIcon
            className={styles.logoIcon}
          />
          <div className={styles.logoName}> {/* Use styles.logoName */}
            <h1 className={styles.logoNameText}>AntiGolpe</h1> {/* Use styles.logoNameText */}
          </div>
        </div>
        <div className={styles.userMenu}>
          <span className={styles.userName}>{userName ? ` ${userName}` : 'Olá, Usuário'}</span>
          <button className={styles.logoutButton} onClick={() => router.push('/')} aria-label="Sair do Dashboard">
            Sair
          </button>
        </div>
      </nav>
    </header>
  );
};