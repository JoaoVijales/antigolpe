import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ locale }) => ({
  locale: locale ?? 'pt',
  timeZone: 'America/Sao_Paulo',
  messages: (await import(`./locales/${locale ?? 'pt'}.json`)).default
}));