import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, AlertCircle, Smartphone, Tablet, CheckCircle, Info } from 'lucide-react';

const StatsSection = ({ user, handleFeatureClick }) => {
    const [plan, setPlan] = React.useState('Graatuito');;
    const [limit, setLimit] = React.useState(1);
    const [usedLimit, setUsedLimit] = React.useState(0);
    const stats = [
        {
            title: "Status da Assinatura",
            value: user.subscriptionStatus,
            details: `Plano: ${plan||"Gratuito"}`,
            icon: <CheckCircle className="w-8 h-8 text-green-500" />,
            color: "green"
        },
        {
            title: "Alertas Recebidos",
            value: `${user.usedLimit || "0"}/${user.limit || "1"}`,
            details: "neste mês",
            icon: <AlertCircle className="w-8 h-8 text-yellow-500" />,
            color: "yellow"
        },
        {
            title: "Dispositivos Conectados",
            value: user.connectedDevices || "0",
            details: user.deviceTypes || "Nenhum dispositivo conectado.",
            icon: <Smartphone className="w-8 h-8 text-primary" />,
            color: "blue"
        },
    ];

    const update = () => {
        if (user) {
            if (user.limit && user.usedLimit && user.plan) {
                setLimit(user.limit)
                setUsedLimit(user.usedLimit);

                if (user.plan === 'Free') {
                    setPlan('Gratuito');
                } else if (user.plan === 'Basic') {
                    setPlan('Basico');
                } else if (user.plan === 'Pro') {
                    setPlan('Pro');
                }
            }
        }
    }

    useEffect(() => {
        update();
    }, [user]);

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
                        onClick={() => handleFeatureClick(`Detalhes de ${stat.title}`)}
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