"use client"
import React, { JSX, useEffect, useRef, useState } from 'react';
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
import { PhoneAuthProvider, multiFactor, RecaptchaVerifier, linkWithCredential } from "firebase/auth";
import InputPhone from '@/components/ui/PhoneInput';
import { auth } from '@/lib/firebase';
import { backendService } from '@/services/backendService';
import { reporters } from 'mocha';

// type og dialog components for fixed Type '{ children: Element[]; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'.

type DialogProps = {
    children?: React.ReactNode;
    className?: string;
};
const DialogContentTyped = DialogContent as React.FC<DialogProps>;
const DialogHeaderTyped = DialogHeader as React.FC<DialogProps>;
const DialogTitleTyped = DialogTitle as React.FC<DialogProps>;
const DialogDescriptionTyped = DialogDescription as React.FC<DialogProps>;
const DialogFooterTyped = DialogFooter as React.FC<DialogProps>;

declare global {
    interface Window {
        recaptchaVerifier?: RecaptchaVerifier;
    }
}
interface WhatsappModalProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    handleFeatureClick: () => void;
}
const WhatsappModal = ({
    isOpen,
    setIsOpen,
    handleFeatureClick,
}: WhatsappModalProps): JSX.Element => {
    const [verificationId, setVerificationId] = useState<string | null>(null);
    const [code, setCode] = useState("");
    const [isVerified, setIsVerified] = useState(false);
    const [isConnecting, setIsConnecting] = useState(false);
    const [phone, setPhone] = useState<string | null>(null);
    const {updatePhone} = useAuthContext()


    const setupRecaptcha = () => {
        if (!window.recaptchaVerifier) {
            window.recaptchaVerifier = new RecaptchaVerifier(
                auth,
                "recaptcha-container",
                {
                    size: "invisible",
                    callback: () => {
                        console.log("Recaptcha resolvido");
                    },
                },
            );
        }
    };

    const handleValidPhone = async (phoneNumber: string) => {
        try {
            setPhone(phoneNumber);
            setupRecaptcha();
            const appVerifier = window.recaptchaVerifier!;
            const provider = new PhoneAuthProvider(auth);
            const verification = await provider.verifyPhoneNumber(
                `+${phoneNumber}`,
                appVerifier
            );
            setVerificationId(verification);
            alert("Código de verificação enviado via SMS.");
        } catch (error) {
            console.error("Erro ao enviar código SMS:", error);
            alert("Erro ao enviar código SMS.");
        }
    };

    const confirmCode = async () => {
        if (!verificationId || !auth.currentUser || code.trim().length < 6) {
            return;
        }

        try {
            setIsConnecting(true);
            const credential = PhoneAuthProvider.credential(verificationId, code);
            const result = await linkWithCredential(auth.currentUser, credential)
            if (phone){
                await updatePhone(phone);
                setIsVerified(true);
                setIsOpen(false)
                console.log("Telefone vinculado:", result.user.phoneNumber);
            } else {
                 setIsOpen(false)
                console.error("Erro ao encontrar numero de telefone:");
            }
            
        } catch (error) {
            console.error("Erro ao confirmar código:", error);
            alert("Código inválido ou erro ao vincular número.");
        } finally {
            setIsConnecting(false);
            setIsOpen(false)
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContentTyped className="bg-neutral-850 border-neutral-700 text-white">
                <DialogHeaderTyped>
                    <DialogTitleTyped className="text-primary">
                        Gerenciar Conexão com WhatsApp
                    </DialogTitleTyped>
                    <DialogDescriptionTyped className="text-gray-400">
                        Conecte ou troque sua conta do WhatsApp. Clique no botão abaixo
                        para autenticar.
                    </DialogDescriptionTyped>
                </DialogHeaderTyped>

                <div className="grid gap-4 py-4">
                    {!isVerified ? (
                        <>
                            <InputPhone onValidPhone={handleValidPhone} />
                            {verificationId && (
                                <>
                                    <input
                                        type="text"
                                        value={code}
                                        onChange={(e) => setCode(e.target.value)}
                                        placeholder="Digite o código SMS"
                                        className="p-2 bg-neutral-800 border border-neutral-600 text-white rounded"
                                    />
                                    <Button
                                        onClick={confirmCode}
                                        disabled={isConnecting || code.trim().length < 6}
                                    >
                                        Confirmar código
                                    </Button>
                                </>
                            )}
                        </>
                    ) : (
                        <div className="text-green-400 text-center">
                            ✅ Telefone verificado com sucesso!
                        </div>
                    )}
                </div>

                <DialogFooterTyped>
                    <DialogClose asChild>
                        <Button
                            type="button"
                            variant="secondary"
                            className="bg-neutral-700 hover:bg-neutral-600 text-gray-200"
                            disabled={isConnecting}
                        >
                            Cancelar
                        </Button>
                    </DialogClose>
                </DialogFooterTyped>

                <div id="recaptcha-container" />
            </DialogContentTyped>
        </Dialog>
    );
};

export default WhatsappModal;