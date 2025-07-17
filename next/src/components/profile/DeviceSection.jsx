import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Smartphone, Settings2 } from 'lucide-react'; // Settings2 as generic "manage" icon
import TelegramModal from './TelegramModal';
import { useAuthContext } from '@/context/AuthContext';
import WhatsappModal from './WhatsappModal';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';


const DeviceSection = ({ handleFeatureClick }) => {
    const [isTelegramModalOpen, setIsTelegramModalOpen] = useState(false);
    const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
    const [telegram, setTelegram] = useState("Desconectado");
    const [whatsapp, setWhatsapp] = useState("Desconectado");
    const { user } = useAuthContext()

    const route = useRouter();
    const telegramUrl = 'https://t.me/ECiladaBot';
    const whatsappUrl = 'https://wa.me/554892255258';

    function openTelegraModal() {
        setIsTelegramModalOpen(true)
    }

    function openWhatsAppModal() {
        setIsWhatsAppModalOpen(true)
    }

    function deviceConect() {
        if (user) {
            setTelegram(user?.TelegramConect ? "Conectado" : "Desconectado");
            setWhatsapp(user?.WhatsAppConnect ? "Conectado" : "Desconectado");
        }

    }

    useEffect(() => {
        deviceConect()
    }, [user])

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-neutral-850 p-8 rounded-xl shadow-xl mb-8"
            >
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                    <Smartphone className="w-6 h-6 mr-3 text-primary" />
                    Dispositivos Conectados
                </h3>
                <div className="space-y-4">
                    <div className="flex sm:flex-row flex-col items-center justify-between p-4 bg-neutral-800 rounded-lg">
                        <div>
                            <p className="font-medium text-gray-200">Telegram</p>
                            <p className="text-sm text-green-400">{telegram}</p>
                        </div>
                        <div className="flex gap-4 sm:flex-row flex-col">
                            <Button
                                size="lg"
                                onClick={() => route.push(telegramUrl)}
                                className="bg-secondary hover:bg-yellow-500 text-background text-lg px-8 py-4 pulse-glow-cilada"
                            >
                                ir para Telegram
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                            <Button variant="outline" className="border-primary text-primary hover:bg-primary/10" onClick={openTelegraModal}>
                                <Settings2 className="w-4 h-4 mr-2" />
                                Gerenciar
                            </Button>
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col items-center justify-between p-4 bg-neutral-800 rounded-lg">
                        <div>
                            <p className="font-medium text-gray-200">WhatsApp</p>
                            <p className="text-sm text-green-400">{whatsapp}</p>
                        </div>
                        <div className="flex gap-4 sm:flex-row flex-col">
                            <Button
                                size="lg"
                                onClick={() => route.push(whatsappUrl)}
                                className="bg-secondary hover:bg-yellow-500 text-background text-lg px-8 py-4 pulse-glow-cilada"
                            >
                                ir para WhatsApp
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                            <Button variant="outline" className="border-primary text-primary hover:bg-primary/10" onClick={openWhatsAppModal}>
                                <Settings2 className="w-4 h-4 mr-2" />
                                Gerenciar
                            </Button>
                        </div>

                    </div>
                </div>
                <p className="text-sm text-gray-500 mt-4">
                    A integração com Telegram permite que o "É Cilada, Bot" envie alertas diretamente para sua conta.
                    A funcionalidade de conectar WhatsApp está em desenvolvimento e será disponibilizada em breve.
                </p>
            </motion.div>
            <TelegramModal
                isOpen={isTelegramModalOpen}
                setIsOpen={setIsTelegramModalOpen}
                handleFeatureClick={handleFeatureClick}
            />
            <WhatsappModal
                isOpen={isWhatsAppModalOpen}
                setIsOpen={setIsWhatsAppModalOpen}
                handleFeatureClick={handleFeatureClick}
            />
        </>
    );
};

export default DeviceSection;