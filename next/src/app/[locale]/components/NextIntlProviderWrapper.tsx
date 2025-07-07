import { ReactNode } from "react";
import { IntlProvider } from 'next-intl';

interface NextIntlProviderWrapperProps {
  children: ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  messages: Record<string, any>;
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
