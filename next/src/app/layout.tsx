import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "@/styles/globals.css";
import Script from "next/script";
import React from 'react';
import { AuthProvider } from "@/context/AuthContext";
import {GoogleAnalyticsWrapper} from "@/lib/ganalytics"


const roboto = Roboto({
    weight: ['400', '500', '700'],
    subsets: ["latin"],
    display: 'swap',
    variable: '--font-primary',
});

export const metadata: Metadata = {
    title: "É Cilada Bot",
    description: "Verifique anúncios em segundos e evite cair em golpes",
    keywords: "não caia em golpes, verificação de anúncios, segurança online, é cilada bot, proteção online",
    authors: [{ name: "ECiladaBot Team" }],
    creator: "ECiladaBot Team",
    applicationName: "EciladaBot",
    icons: {
        icon: "/images/logo.png",
        apple: "/images/logo.png",
        other: [
            { rel: "manifest", url: "/manifest.json" },
            { rel: "apple-touch-icon", url: "/images/logo.png" }
        ]
    },
    appleWebApp: {
        capable: true,
        statusBarStyle: "default",
        title: "É Cilada Bot",
        startupImage: "/images/logo.png"
    }
    // Remova themeColor e viewport daqui!
};

export const viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    themeColor: "#ffffff"
};


export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pt-BR">
            <body className={roboto.variable}>
                <Script src="https://www.gstatic.com/firebasejs/9.1.0/firebase-app-compat.js" strategy="beforeInteractive" />
                <Script src="https://www.gstatic.com/firebasejs/9.1.0/firebase-auth-compat.js" strategy="beforeInteractive" />
                
                <GoogleAnalyticsWrapper />
                <main>
                    <AuthProvider>
                        {children}
                    </AuthProvider>
                </main>
            </body>
        </html>
    );
}