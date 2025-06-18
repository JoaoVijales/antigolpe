'use client';

import React, { useState } from 'react';
import styles from './ProfileContent.module.css';
import Device from './Devices/Device';
import { useRouter } from 'next/navigation';

interface ProfileContentProps {
    user: {
        displayName: string | null;
        email: string | null;
        phoneNumber: string | null;
    };
    onUpdateProfile: (data: { displayName: string; phoneNumber: string }) => Promise<void>;
}

export const ProfileContent: React.FC<ProfileContentProps> = ({ user, onUpdateProfile }) => {
    const router = useRouter();
    const [displayName, setDisplayName] = useState(user.displayName || '');
    const [phoneNumber] = useState(user.phoneNumber || '');
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    function planConfig() {
        router.push('');
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);

        try {
            await onUpdateProfile({ displayName, phoneNumber });
            setSuccess('Perfil atualizado com sucesso!');
            setIsEditing(false);
        } catch (err) {
            setError('Erro ao atualizar perfil. Tente novamente.');
            console.error('Erro ao atualizar perfil:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.profileContent}>
            <div className={styles.profileHeader}>
                <h2>Meu Perfil</h2>
                <button
                    className={styles.editButton}
                    onClick={() => setIsEditing(!isEditing)}
                    disabled={loading}
                >
                    {isEditing ? 'Cancelar' : 'Editar Perfil'}
                </button>
            </div>

            {error && <div className={styles.error}>{error}</div>}
            {success && <div className={styles.success}>{success}</div>}

            <form onSubmit={handleSubmit} className={styles.profileForm}>
                <div className={styles.formGroup}>
                    <label htmlFor="email">E-mail</label>
                    <input
                        type="email"
                        id="email"
                        value={user.email || ''}
                        disabled
                        className={styles.input}
                    />
                    <p className={styles.helpText}>O e-mail não pode ser alterado</p>
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="displayName">Nome</label>
                    <input
                        type="text"
                        id="displayName"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        disabled={!isEditing}
                        className={styles.input}
                        required
                    />
                </div>

                {isEditing && (
                    <div className={styles.formActions}>
                        <button
                            type="submit"
                            className={styles.saveButton}
                            disabled={loading}
                        >
                            {loading ? 'Salvando...' : 'Salvar Alterações'}
                        </button>
                    </div>
                )}
            </form>
            <Device  />

            <div className={styles.securitySection}>
                <h3>Segurança</h3>
                <div className={styles.securityOptions}>
                    <button className={styles.securityButton}>
                        <span className={styles.buttonIcon}>🔑</span>
                        Alterar Senha
                    </button>
                     <button className={styles.securityButton}>
                        <span className={styles.buttonIcon}>💳</span>
                        Assinatura
                    </button>
                    {/*
                    <button className={styles.securityButton}>
                        <span className={styles.buttonIcon}>🔒</span>
                        Sessões Ativas
                    </button> */}
                </div>
            </div>

            {/* <div className={styles.preferencesSection}>
                <h3>Preferências</h3>
                <div className={styles.preferencesOptions}>
                    <div className={styles.preferenceItem}>
                        <label className={styles.switch}>
                            <input type="checkbox" defaultChecked />
                            <span className={styles.slider}></span>
                        </label>
                        <div className={styles.preferenceInfo}>
                            <h4>Notificações por E-mail</h4>
                            <p>Receba alertas importantes por e-mail</p>
                        </div>
                    </div>

                    <div className={styles.preferenceItem}>
                        <label className={styles.switch}>
                            <input type="checkbox" defaultChecked />
                            <span className={styles.slider}></span>
                        </label>
                        <div className={styles.preferenceInfo}>
                            <h4>Notificações por SMS</h4>
                            <p>Receba alertas importantes por SMS</p>
                        </div>
                    </div>

                    <div className={styles.preferenceItem}>
                        <label className={styles.switch}>
                            <input type="checkbox" defaultChecked />
                            <span className={styles.slider}></span>
                        </label>
                        <div className={styles.preferenceInfo}>
                            <h4>Notificações Push</h4>
                            <p>Receba alertas importantes no navegador</p>
                        </div>
                    </div>
                </div>
            </div> */}
        </div>
    );
};