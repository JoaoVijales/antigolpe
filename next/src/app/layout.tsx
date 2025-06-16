import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "@/styles/globals.css";
import Script from "next/script";
import Head from "next/head";
import { AuthProvider } from '@/context/AuthContext';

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
      title: "AntiGolpe",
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
      <Head>
        <link rel="icon" href="/images/logo-icon0.png" />
        <meta charSet="UTF-8" />
        <meta name="description" content="Verifique anúncios em segundos e evite cair em golpes" />
        <meta name="keywords" content="anti golpe, verificação de anúncios, segurança online" />
        <meta name="author" content="AntiGolpe Team" />
        <meta name="theme-color" content="#ffffff" />
        <meta name="application-name" content="AntiGolpe" />
        <meta name="msapplication-TileColor" content="#ffffff" />
        <meta name="msapplication-TileImage" content="/images/logo-icon0.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="AntiGolpe" />
        <link rel="apple-touch-icon" href="/images/logo-icon0.png" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Segoe+UI:wght@400;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="stylesheet" href="/styles/animate.css" />
      </Head>
      <body className={roboto.variable}>
        <Script src="https://www.gstatic.com/firebasejs/9.1.0/firebase-app-compat.js" strategy="beforeInteractive" />
        <Script src="https://www.gstatic.com/firebasejs/9.1.0/firebase-auth-compat.js" strategy="beforeInteractive" />
        {/* <Header activeSectionId="home" /> */}
        <AuthProvider>
          <main style={{ marginBottom: "4rem" }}>
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
