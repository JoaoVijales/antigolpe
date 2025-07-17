"use client"
import React, { JSX, useState } from 'react';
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
import { Button } from '@/components/ui/button';
import {
    PhoneAuthProvider,
    RecaptchaVerifier,
    linkWithCredential,
} from "firebase/auth";
import InputPhone from '@/components/ui/PhoneInput';
import { auth } from '@/lib/firebase';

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
    const { updatePhone } = useAuthContext();

    const setupRecaptcha = () => {
        try {
            if (!window.recaptchaVerifier) {
                window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
                    size: "invisible",
                    callback: () => {
                        console.log("Recaptcha resolvido");
                    },
                });
            }
        } catch (err) {
            console.error("Erro ao iniciar reCAPTCHA:", err);
        }
    };

    const handleValidPhone = (phoneNumber: string) => {
        setPhone(phoneNumber);
    };

    const sendVerificationCode = async () => {
        if (!phone) return;
        try {
            setupRecaptcha();
            const appVerifier = window.recaptchaVerifier!;
            const provider = new PhoneAuthProvider(auth);
            const verification = await provider.verifyPhoneNumber(`+${phone}`, appVerifier);
            setVerificationId(verification);
            //alert("Código de verificação enviado via SMS.");
        } catch (error) {
            console.error("Erro ao enviar código SMS:", error);
            //alert("Erro ao enviar código SMS.");
        }
    };

    const resetVerification = () => {
        setVerificationId(null);
        setCode("");
        setIsVerified(false);
    };

    const confirmCode = async () => {
        if (!verificationId || !auth.currentUser || code.trim().length < 6) return;

        try {
            setIsConnecting(true);
            const credential = PhoneAuthProvider.credential(verificationId, code);
            const result = await linkWithCredential(auth.currentUser, credential);

            if (phone) {
                const response = await updatePhone(phone);
                if (response?.WhatsAppConnect) {
                    setIsVerified(true);
                    console.log("Telefone vinculado:", result.user.phoneNumber);
                } else {
                    console.error("Erro ao atualizar telefone no backend:", response?.error);
                    alert("Erro ao atualizar telefone. Tente novamente.");
                    return
                }
            } else {
                console.error("Erro: telefone não encontrado");
            }
        } catch (error: any) {
            if (error.code === 'auth/provider-already-linked') {
                console.warn("Número já vinculado. Atualizando backend mesmo assim.");
                if (phone) {
                    const response = await updatePhone(phone);
                    if (response?.WhatsAppConnect) {
                        setIsVerified(true);
                        console.log("Telefone vinculado:");
                    } else {
                        console.error("Erro ao atualizar telefone no backend:", response?.error);
                        alert("Erro ao atualizar telefone. Tente novamente.");
                        return
                    }
                } else {
                    console.error("Erro: telefone não encontrado");
                }
            } else if (error.code === 'auth/invalid-verification-code') {
                console.error("Código de verificação inválido");
                alert("Código inválido. Tente novamente.");
                return;
            } else {
                console.error("Erro ao vincular número:", error);
                alert("Erro ao vincular número. Tente novamente.");
                return;
            }
        } finally {
            setIsConnecting(false);
        }


        setIsOpen(false);
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContentTyped className="bg-neutral-850 border border-neutral-700 text-white">
                <DialogHeaderTyped>
                    <DialogTitleTyped className="text-primary">
                        Gerenciar Conexão com WhatsApp
                    </DialogTitleTyped>
                    <DialogDescriptionTyped className="text-gray-400">
                        Conecte ou troque sua conta do WhatsApp. Digite seu número e envie para autenticar.
                    </DialogDescriptionTyped>
                </DialogHeaderTyped>

                <div className="grid gap-4 py-4">
                    {!isVerified ? (
                        <>
                            {!verificationId ? (
                                <>
                                    <InputPhone onValidPhone={handleValidPhone} />
                                    <Button
                                        onClick={sendVerificationCode}
                                        disabled={!phone}
                                        className="w-full"
                                    >
                                        Enviar código
                                    </Button>
                                </>
                            ) : (
                                <>
                                    {verificationId && (
                                        <div className="flex flex-col gap-4">
                                            <input
                                                type="text"
                                                value={code}
                                                onChange={(e) => setCode(e.target.value)}
                                                placeholder="Digite o código SMS"
                                                className="w-full p-2 rounded bg-neutral-800 border border-neutral-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                            <Button
                                                onClick={confirmCode}
                                                disabled={isConnecting || code.trim().length < 6}
                                                className="w-full"
                                            >
                                                {isConnecting ? 'Conectando...' : 'Confirmar código'}
                                            </Button>
                                            <Button
                                                onClick={resetVerification}
                                                className="w-full"
                                            >
                                                Alterar Numero
                                            </Button>
                                        </div>
                                    )}
                                </>
                            )}
                        </>
                    ) : (
                        <div className="text-green-400 text-center text-sm">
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
                            onClick={() => resetVerification()}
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
