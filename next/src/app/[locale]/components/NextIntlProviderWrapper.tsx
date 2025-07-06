import { ReactNode } from "react";
import { IntlProvider } from 'next-intl';

interface NextIntlProviderWrapperProps {
  children: ReactNode;
  messages: any;
  locale: string;
  timeZone?: string;
}

export function NextIntlProviderWrapper({
  children,
  messages,
  locale,
  timeZone = 'America/Sao_Paulo'
}: NextIntlProviderWrapperProps) {
  return (
    <IntlProvider locale={locale} messages={messages} timeZone={timeZone}>
      {children}
    </IntlProvider>
  );
}
