import React, { useEffect, useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/use-toast';
import TelegramLogin from './TelegramLogin';
import { useAuthContext } from '@/context/AuthContext';

const TelegramModal = ({ isOpen, setIsOpen, handleFeatureClick }) => {
    const [telegramUser, setTelegramUser] = useState('');
    const { updateTelegramChatId } = useAuthContext()


    const handleConnect = async () => {
        console.log('[TelegramModal] Chamando handleConnect com:', telegramUser);
        await updateTelegramChatId(telegramUser)
        console.log('[TelegramModal] Requisição enviada');
        //handleFeatureClick(`Conexão com UID: ${telegramUid}`);
        setIsOpen(false);
    };

    useEffect(() => {
        if (telegramUser?.id) {
            console.log('[TelegramModal] Detecção do TelegramUser:', telegramUser);
            handleConnect()
        }
    }, [telegramUser])

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="bg-neutral-850 border-neutral-700 text-white">
                <DialogHeader>
                    <DialogTitle className="text-primary">Gerenciar Conexão com Telegram</DialogTitle>
                    <DialogDescription className="text-gray-400">
                        Conecte ou troque sua conta do Telegram. Insira seu User ID para vincular sua conta.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <TelegramLogin setTelegramUser={setTelegramUser} />
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="secondary" className="bg-neutral-700 hover:bg-neutral-600 text-gray-200">
                            Cancelar
                        </Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default TelegramModal;