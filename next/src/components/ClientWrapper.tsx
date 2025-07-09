'use client';

import { NextIntlClientProvider } from 'next-intl';
import { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  locale: string;
  messages: Record<string, string>;
  timeZone?: string;
};

export default function ClientWrapper({
  children,
  locale,
  messages,
  timeZone = 'America/Sao_Paulo'
}: Props) {
  return (
    <NextIntlClientProvider
      locale={locale}
      messages={messages}
      timeZone={timeZone} // ✅ define o timeZone aqui
    >
      {children}
    </NextIntlClientProvider>
  );
}
