"use client"
import React, { useEffect, useRef, useState } from 'react';
import { useAuthContext } from '@/context/AuthContext';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogClose,
  } from '@/components/ui/dialog';
import TelegramLogin from './TelegramLogin';
import { Button } from '@/components/ui/button'; 

export default function TelegramModal({ isOpen, setIsOpen, handleFeatureClick }) {
    const [telegramUser, setTelegramUser] = useState('');
    const { updateTelegramChatId } = useAuthContext()
    const mountedRef = useRef(true);

    useEffect(() => {
        mountedRef.current = true;
        return () => {
            mountedRef.current = false;
        };
    }, []);

    const handleConnect = async () => {
        try {
            await updateTelegramChatId(telegramUser);
            if (mountedRef.current) {
                setIsOpen(false);
            }
        } catch (err) {
            console.error('[TelegramModal] Erro ao conectar Telegram:', err);
        }
    };

    useEffect(() => {
        if (telegramUser?.id) {
            handleConnect();
        }
    }, [telegramUser]);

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
                        <Button asChild  type="button" variant="secondary" className="bg-neutral-700 hover:bg-neutral-600 text-gray-200">
                            Cancelar
                        </Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
