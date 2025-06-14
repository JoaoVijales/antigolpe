'use client';

import React from 'react';
import styles from './DashboardContent.module.css';
import Link from  'next/link';
import { useRouter } from 'next/navigation';
import ChatPage from '../Chat/Chat';

interface DashboardContentProps {
    userName: string;
}

export const DashboardContent: React.FC<DashboardContentProps> = ({ userName }) => {
    const router = useRouter();
    return (
        <div className={styles.dashboardContent}>
            <div className={styles.containerInline}>
                <div>
                    <div className={styles.welcomeSection}>
                        <h2>Bem-vindo(a)!</h2>
                        <p>Gerencie sua conta e acompanhe suas atividades</p>
                    </div>
                    <div className={styles.quickActions}>
                        <h3>Ações Rápidas</h3>
                        <div className={styles.actionsGrid}>
                            <button className={styles.actionButton} onClick={() => router.push('/profile')}>
                                <span className={styles.actionIcon}>⚙️</span>
                                Configurações
                            </button>
                            <button className={styles.actionButton} onClick={() => router.push('/feedback')}>
                                <span className={styles.actionIcon}>❓</span>
                                Suporte
                            </button>
                        </div>
                    </div>
                </div>
                <div className={styles.statsSection}>
                    <h2>Estatísticas</h2>
                    <div className={styles.statsGrid}>
                        <div className={styles.statCard}>
                            <h3>Status da Assinatura</h3>
                            <p className={styles.statValue}>Ativa</p>
                            <p className={styles.statDescription}>Plano basico</p>
                        </div>

                        <div className={styles.statCard}>
                            <h3>Alertas Recebidos</h3>
                                <div className={styles.statContainerLine}>
                                    <p className={styles.statValue}>5</p><span className={styles.statValueLimit}>/10</span>
                            </div>
                            <p className={styles.statDescription}>nesse mês</p>
                        </div>

                        <div className={styles.statCard}>
                            <h3>Dispositivos Conectados</h3>
                            <p className={styles.statValue}>1</p>
                            <p className={styles.statDescription}>Smartphone e Tablet</p>
                        </div>
                    </div>
                </div>
                
            </div>
 <ChatPage />
        </div>
    );
}; 