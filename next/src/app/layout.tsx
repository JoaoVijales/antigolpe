import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "@/styles/globals.css";
import Script from "next/script";
import React from 'react';
import { AuthProvider } from "@/context/AuthContext";
import { usePathname } from 'next/navigation'; 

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

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID!;

function GoogleAnalytics({ path }: { path: string }) {
    useEffect(() => {
        if (!window.gtag) return;
        window.gtag('config', GA_MEASUREMENT_ID, {
            page_path: path,
        });
    }, [path]);

    return null;
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const pathname = usePathname();
    return (
        <html lang="pt-BR">
            <head>
                <Script
                    src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
                    strategy="afterInteractive"
                />
                <Script
                    id="gtag-init"
                    strategy="afterInteractive"
                    dangerouslySetInnerHTML={{
                        __html: `
                            window.dataLayer = window.dataLayer || [];
                            function gtag(){dataLayer.push(arguments);}
                            gtag('js', new Date());
                            gtag('config', '${GA_MEASUREMENT_ID}', {
                                page_path: window.location.pathname,
                            });
                        `,
                    }}
                />
            </head>
            <body className={roboto.variable}>
                <Script src="https://www.gstatic.com/firebasejs/9.1.0/firebase-app-compat.js" strategy="beforeInteractive" />
                <Script src="https://www.gstatic.com/firebasejs/9.1.0/firebase-auth-compat.js" strategy="beforeInteractive" />
                
                <GoogleAnalytics path={pathname} />
                <main>
                    <AuthProvider>
                        {children}
                    </AuthProvider>
                </main>
            </body>
        </html>
    );
}