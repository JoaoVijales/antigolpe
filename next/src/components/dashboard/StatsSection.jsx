'use client'
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, AlertCircle, Smartphone, Tablet, CheckCircle, Info } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

const StatsSection = ({ user, handleFeatureClick, plan }) => {
    const router = useRouter()
    const [connectedDevices, setConnectedDevices] = useState("0")
    const [deviceTypes, setDeviceTypes] = useState("Nenhum dispositivo conectado.")
    const locale  = useLocale()

    function redirect(stat) {
        if (stat?.url) {
            router.push(stat.url)
        }
        handleFeatureClick()
    }

    function devices() {
        if (user) {
            if (user?.TelegramConect) {
                setConnectedDevices("1")
                setDeviceTypes("Telegram conectado")
            } else {
                setConnectedDevices("0")
                setDeviceTypes("Nenhum dispositivo conectado.")
            }
        }
    }

    useEffect(()=>{
        devices()
    }, [user])
    
    const stats = [
        {
            title: "Status da Assinatura",
            value: user?.plan ?? "Free",
            details: `Plano: ${plan ?? "Gratuito"}`,
            icon: <CheckCircle className="w-8 h-8 text-green-500" />,
            color: "green"
        },
        {
            title: "Analizes Recebidas",
            value: `${user?.usedLimit ?? "0"}/${user?.limit ?? "1"}`,
            details: "neste mês",
            icon: <AlertCircle className="w-8 h-8 text-yellow-500" />,
            color: "yellow"
        },
        {
            title: "Dispositivos Conectados",
            value: connectedDevices,
            details: deviceTypes,
            icon: <Smartphone className="w-8 h-8 text-primary" />,
            color: "blue",
            url: `/${locale}/profile`
        },
    ];

    
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
        >
            <h2 className="text-xl font-semibold text-white mb-4">Suas Estatísticas</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.6 + index * 0.1, ease: "easeOut" }}
                        className="glass-effect-cilada p-6 rounded-xl shadow-lg hover:shadow-primary/30 transition-shadow duration-300 flex flex-col justify-between"
                        onClick={() => redirect(stat)}
                    >
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-lg font-medium text-gray-300">{stat.title}</h3>
                                {stat.icon}
                            </div>
                            <p className={`text-3xl font-bold mb-1 ${stat.color === "green" ? "text-green-400" : stat.color === "yellow" ? "text-yellow-400" : "text-primary"}`}>
                                {stat.value}
                            </p>
                        </div>
                        <p className="text-sm text-gray-400 mt-2">{stat.details}</p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default StatsSection;