'use client';

import React from 'react';
import styles from './DashboardContent.module.css';
import { useRouter } from 'next/navigation';
// import Image from 'next/image';
// import ChatPage from '../Chat/Chat';
import IconSettings from '@/components/IconsSvg/IconSettings';
import IconHelp from '@/components/IconsSvg/IconHelp';

export const DashboardContent: React.FC = () => {
    const router = useRouter();
    return (
        <div className={styles.dashboardContent}>
            <div className={styles.containerInline}>
                <div style={{ width: '45%' }}>
                    <div className={styles.welcomeSection}>
                        <h2>Bem-vindo(a)!</h2>
                        <p>Gerencie sua conta e acompanhe suas atividades</p>
                    </div>
                    <div className={styles.quickActions}>
                        <h3>Ações Rápidas</h3>
                        <div className={styles.actionsGrid}>
                            <button className={styles.actionButton} onClick={() => router.push('/profile')}>
                                <span className={styles.actionIcon}>
                                    <IconSettings
                                        width={48} 
                                        height={48} 
                                        strokeWidth={16}
                                        />
                                </span>
                                Configurações
                            </button>
                            <button className={styles.actionButton} onClick={() => router.push('/feedback')}>
                                <span className={styles.actionIcon}>
                                    <IconHelp
                                        width={48}
                                        height={48}
                                        strokeWidth={8}
                                        />
                                </span>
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
        </div>
    );
};