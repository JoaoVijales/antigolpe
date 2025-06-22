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
    const [telegramUser, setTelegramUser] = useState(null);
    const [isConnecting, setIsConnecting] = useState(false);
    const { updateTelegramChatId } = useAuthContext()
    const mountedRef = useRef(true);

    useEffect(() => {
        mountedRef.current = true;
        return () => {
            mountedRef.current = false;
        };
    }, []);

    const handleConnect = async () => {
        if (!telegramUser || !telegramUser.id) {
            //console.error('[TelegramModal] Tentativa de conectar sem usuário válido:', telegramUser);
            return;
        }

        try {
            //console.log('[TelegramModal] Iniciando conexão com Telegram:', telegramUser);
            setIsConnecting(true);
            
            await updateTelegramChatId(telegramUser);
            
            if (mountedRef.current) {
                //console.log('[TelegramModal] Conexão realizada com sucesso');
                setIsOpen(false);
                setTelegramUser(null); // Reset do estado
            }
        } catch (err) {
            console.error('[TelegramModal] Erro ao conectar Telegram:', err);
            if (mountedRef.current) {
                // Aqui você pode adicionar um toast ou notificação de erro
                alert('Erro ao conectar com o Telegram. Tente novamente.');
            }
        } finally {
            if (mountedRef.current) {
                setIsConnecting(false);
            }
        }
    };

    // Função para capturar o usuário do Telegram
    const handleTelegramUser = (user) => {
        //console.log('[TelegramModal] Usuário do Telegram recebido:', user);
        if (mountedRef.current) {
            setTelegramUser(user);
        }
    };

    useEffect(() => {
        if (telegramUser?.id) {
            //console.log('[TelegramModal] Usuário detectado, iniciando conexão automática');
            handleConnect();
        }
    }, [telegramUser]);

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="bg-neutral-850 border-neutral-700 text-white">
                <DialogHeader>
                    <DialogTitle className="text-primary">Gerenciar Conexão com Telegram</DialogTitle>
                    <DialogDescription className="text-gray-400">
                        Conecte ou troque sua conta do Telegram. Clique no botão abaixo para autenticar.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    {isConnecting ? (
                        <div className="flex justify-center items-center py-4">
                            <div className="text-gray-400">Conectando com o Telegram...</div>
                        </div>
                    ) : (
                        <TelegramLogin setTelegramUser={handleTelegramUser} />
                    )}
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button 
                            asChild 
                            type="button" 
                            variant="secondary" 
                            className="bg-neutral-700 hover:bg-neutral-600 text-gray-200"
                            disabled={isConnecting}
                        >
                            Cancelar
                        </Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
