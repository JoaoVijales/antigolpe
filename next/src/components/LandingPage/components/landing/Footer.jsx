
import React, { useRef } from 'react';
import { ShieldAlert, Mail, Info, Lock, FileText, Users, Award } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { usePixelObserver } from '@/lib/fpixel';
import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';

const Footer = ({ handleFeatureClick }) => {
    const currentYear = new Date().getFullYear();
    const route = useRouter();
    const suportUrl = 'https://wa.me/5548988699159'
    const ref = useRef(null);
    const t = useTranslations('Footer');
    const locale  = useLocale()
    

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
                            {t('description')}
                        </p>
                    </div>

                    <div>
                        <span className="font-semibold text-primary mb-3 block">{t('resources')}</span>
                        <ul className="space-y-2">
                            <li><button onClick={() => linkInPage("features")} className="text-gray-400 hover:text-secondary transition-colors text-sm flex items-center"><Info className="w-4 h-4 mr-2" />{t('howItWorks')}</button></li>
                            <li><button onClick={() => linkInPage("pricing")} className="text-gray-400 hover:text-secondary transition-colors text-sm flex items-center"><Award className="w-4 h-4 mr-2" />{t('plansAndPrices')}</button></li>
                            <li><button onClick={() => linkInPage("testimonials")} className="text-gray-400 hover:text-secondary transition-colors text-sm flex items-center"><Users className="w-4 h-4 mr-2" />{t('community')}</button></li>
                        </ul>
                    </div>

                    <div>
                        <span className="font-semibold text-primary mb-3 block">{t('legal')}</span>
                        <ul className="space-y-2">
                            <li><button onClick={() => route.push(`/${locale}/terms-of-service`)} className="text-gray-400 hover:text-secondary transition-colors text-sm flex items-center"><FileText className="w-4 h-4 mr-2" />{t('termsOfUse')}</button></li>
                            <li><button onClick={() => route.push(`/${locale}/privacy-policy`)} className="text-gray-400 hover:text-secondary transition-colors text-sm flex items-center"><Lock className="w-4 h-4 mr-2" />{t('privacyPolicy')}</button></li>
                        </ul>
                    </div>

                    <div>
                        <span className="font-semibold text-primary mb-3 block">{t('contact')}</span>
                        <ul className="space-y-2">
                            <li>
                                <button onClick={()=> route.push(suportUrl)} className="text-gray-400 hover:text-secondary transition-colors text-sm">
                                    {t('whatsapp')}
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-primary/20 mt-8 pt-8 text-center">
                    <p className="text-gray-500 text-sm">
                        {t('copyright', { currentYear })}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                        {t('disclaimer')}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
