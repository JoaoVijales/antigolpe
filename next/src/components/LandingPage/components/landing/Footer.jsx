
import React, { useRef } from 'react';
import { ShieldAlert, Mail, Info, Lock, FileText, Users, Award } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { usePixelObserver } from '@/lib/fpixel';

const Footer = ({ handleFeatureClick }) => {
    const currentYear = new Date().getFullYear();
    const route = useRouter();
    const suportUrl = 'https://wa.me/5548988699159'
    const ref = useRef < HTMLDivElement > (null);

    function linkInPage(id) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }

    usePixelObserver(ref, 'view_footer', {
        origin: 'footer',
    });

    return (
        <footer className="py-12 border-t border-primary/20">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                                <ShieldAlert className="w-6 h-6 text-background" />
                            </div>
                            <span className="text-2xl font-bold gradient-text-cilada">É Cilada, Bot</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            Sua proteção inteligente contra golpes e fraudes online, direto no Telegram.
                        </p>
                    </div>

                    <div>
                        <span className="font-semibold text-primary mb-3 block">Recursos</span>
                        <ul className="space-y-2">
                            <li><button onClick={() => linkInPage("features")} className="text-gray-400 hover:text-secondary transition-colors text-sm flex items-center"><Info className="w-4 h-4 mr-2" />Como Funciona</button></li>
                            <li><button onClick={() => linkInPage("pricing")} className="text-gray-400 hover:text-secondary transition-colors text-sm flex items-center"><Award className="w-4 h-4 mr-2" />Planos e Preços</button></li>
                            <li><button onClick={() => linkInPage("testimonials")} className="text-gray-400 hover:text-secondary transition-colors text-sm flex items-center"><Users className="w-4 h-4 mr-2" />Comunidade</button></li>
                        </ul>
                    </div>

                    <div>
                        <span className="font-semibold text-primary mb-3 block">Legal</span>
                        <ul className="space-y-2">
                            <li><button onClick={() => route.push("/terms-of-service")} className="text-gray-400 hover:text-secondary transition-colors text-sm flex items-center"><FileText className="w-4 h-4 mr-2" />Termos de Uso</button></li>
                            <li><button onClick={() => route.push("/privacy-policy")} className="text-gray-400 hover:text-secondary transition-colors text-sm flex items-center"><Lock className="w-4 h-4 mr-2" />Política de Privacidade</button></li>
                        </ul>
                    </div>

                    <div>
                        <span className="font-semibold text-primary mb-3 block">Contato</span>
                        <ul className="space-y-2">
                            {/* <li>
                                <button onClick={handleFeatureClick} className="text-gray-400 hover:text-secondary transition-colors text-sm flex items-center">
                                    <Mail className="w-4 h-4 mr-2" />
                                    suporte@ecilada.bot
                                </button>
                            </li>
                            <li><button onClick={handleFeatureClick} className="text-gray-400 hover:text-secondary transition-colors text-sm">FAQ</button></li> */}
                            <li>
                                <button onClick={()=> route.push(suportUrl)} className="text-gray-400 hover:text-secondary transition-colors text-sm">
                                    WhatsApp
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-primary/20 mt-8 pt-8 text-center">
                    <p className="text-gray-500 text-sm">
                        © {currentYear} É Cilada, Bot. Todos os direitos reservados. Desenvolvido para sua segurança.
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                        É Cilada, Bot é uma ferramenta independente e não possui vínculo com o Reclame Aqui ou Telegram Inc.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
