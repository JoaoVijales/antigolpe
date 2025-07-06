import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AntiGolpe - Redirecionando...',
  description: 'Redirecionando para o idioma apropriado...',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        {children}
      </body>
    </html>
  );
} 