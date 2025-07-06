import createMiddleware from 'next-intl/middleware';
 
export default createMiddleware({
  // Lista de idiomas suportados
  locales: ['en', 'pt'],
  
  // Idioma padrão (usado quando não consegue detectar)
  defaultLocale: 'pt',
  
  // Sempre prefixar URLs com o idioma (/pt, /en)
  localePrefix: 'always',
  
  // Habilita detecção automática do idioma do navegador
  localeDetection: true,
  
  // Configurações adicionais para melhor detecção
  alternateLinks: true
});
 
export const config = {
  // Matcher para aplicar o middleware em todas as rotas exceto arquivos estáticos
  matcher: [
    // Match all pathnames except for
    // - … if they start with `/api`, `/_next` or `/_vercel`
    // - … the ones containing a dot (e.g. `favicon.ico`)
    '/((?!api|_next|_vercel|.*\\..*).*)'
  ]
};
