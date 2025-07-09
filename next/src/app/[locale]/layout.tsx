import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "@/styles/globals.css";
import Script from "next/script";
import React from "react";
import { AuthProvider } from "@/context/AuthContext";
import { GoogleAnalyticsWrapper } from "@/lib/ganalytics";
import { getMessages } from "next-intl/server";
import ClientWrapper from "@/components/ClientWrapper"; // componente client que envolve NextIntlClientProvider

const roboto = Roboto({
    weight: ["400", "500", "700"],
    subsets: ["latin"],
    display: "swap",
    variable: "--font-primary",
});

export async function generateMetadata(): Promise<Metadata> {
    const messages = await getMessages();
    const t = messages.Head;

    return {
        title: t.title,
        description: t.description,
        keywords: t.keywords,
        authors: [{ name: t.author }],
        creator: t.creator,
        applicationName: t.applicationName,
        icons: {
            icon: "/images/logo.png",
            apple: "/images/logo.png",
            other: [
                { rel: "manifest", url: "/manifest.json" },
                { rel: "apple-touch-icon", url: "/images/logo.png" },
            ],
        },
        appleWebApp: {
            capable: true,
            statusBarStyle: "default",
            title: t.title,
            startupImage: "/images/logo.png",
        },
    };
}

export const viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    themeColor: "#ffffff",
};

// ⚠️ Aqui: recebe Promise e aguarda props para desestruturar corretamente!
export default async function RootLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale: rawLocale } = await params;

    const supportedLocales = ["pt", "en"];
    const locale = supportedLocales.includes(rawLocale) ? rawLocale : "pt";


    const messages = await getMessages({ locale });


    return (
        <html lang={locale}>
            <body className={roboto.variable}>
                <Script
                    src="https://www.gstatic.com/firebasejs/9.1.0/firebase-app-compat.js"
                    strategy="beforeInteractive"
                />
                <Script
                    src="https://www.gstatic.com/firebasejs/9.1.0/firebase-auth-compat.js"
                    strategy="beforeInteractive"
                />

                <GoogleAnalyticsWrapper />
                <main>
                    {/* Cliente wrapper que usa NextIntlClientProvider */}
                    <ClientWrapper locale={locale} messages={messages}>
                        <AuthProvider>{children}</AuthProvider>
                    </ClientWrapper>
                </main>
            </body>
        </html>
    );
}
