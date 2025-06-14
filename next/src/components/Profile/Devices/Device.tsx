import React, { useEffect, useState } from 'react';
import styles from './Device.module.css';
import TelegramLogin from './Telegram/TelegramLogin';
interface DeviceProps {
    deviceName: string;
    deviceType: string;
    deviceStatus: string;
    deviceLastSeen: string;
    onDelete: () => void;
}


export default function Device({ user, onUpdateProfile }: { user: any; onUpdateProfile: any; }) {

    const [displayName, setDisplayName] = useState(user.displayName || '');
    const [phoneNumber, setPhoneNumber] = useState(user.phoneNumber || '');
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
;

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
        <>
            <div className={styles.deviceHeader}>
                <h2>Dispositivos</h2>
            </div>

            {error && <div className={styles.error}>{error}</div>}
            {success && <div className={styles.success}>{success}</div>}

            <div className={styles.devices}>
                <div className={styles.devicesGroup}>
                    <h3>whatsapp</h3>
                    <button
                        className={styles.editButton}
                        onClick={() => setIsEditing(!isEditing)}
                        disabled={loading}
                    >
                        {isEditing ? 'Cancelar' : 'Editar Perfil'}
                    </button>
                </div>

                <div className={styles.devicesGroup}>
                    <h3>Telegram</h3>
                    <TelegramLogin />
                </div>
            </div>
        </>
    );
}