'use client'
import React, {useState } from 'react';
import styles from './Device.module.css';
import TelegramLogin from './Telegram/TelegramLogin';

// interface DeviceProps {
//     deviceName: string;
//     deviceType: string;
//     deviceStatus: string;
//     deviceLastSeen: string;
//     onDelete: () => void;
// }


export default function Device() {

    // const [displayName, setDisplayName] = useState(user.displayName || '');
    // const [phoneNumber, setPhoneNumber] = useState(user.phoneNumber || '');
    const [isEditing, setIsEditing] = useState(false);
    // const [loading, setLoading] = useState(false);
    // const [error, setError] = useState<string | null>(null);
    // const [success, setSuccess] = useState<string | null>(null);


    return (
        <>
            <div className={styles.deviceHeader}>
                <h2>Dispositivos</h2>
            </div>

            {/* {error && <div className={styles.error}>{error}</div>}
            {success && <div className={styles.success}>{success}</div>} */}

            <div className={styles.devices}>
                <div className={styles.devicesGroup}>
                    <h3>whatsapp</h3>
                    <p>Em breve!</p>
                    {/* <button
                        className={styles.editButton}
                        onClick={() => setIsEditing(!isEditing)}
                        
                    >
                        {isEditing ? 'Cancelar' : 'Editar Perfil'}
                    </button> */}
                </div>

                <div className={styles.devicesGroup}>
                    <h3>Telegram</h3>
                    <TelegramLogin />
                </div>
            </div>
        </>
    );
}