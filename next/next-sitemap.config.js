/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://eciladabot.com.br', // Altere para seu domínio real
    generateRobotsTxt: true,
    generateIndexSitemap: true,
    sitemapSize: 5000,
    changefreq: 'weekly',
    priority: 0.7,
    exclude: ['/admin', '/login', '/painel/*','/dashboard', '/profile', '/feedback'], // Ajuste conforme suas rotas privadas
    robotsTxtOptions: {
      policies: [
        {
          userAgent: '*',
          allow: '/',
          disallow: ['/admin', '/login', '/painel/', '/dashboard', '/profile', '/feedback'],
        },
      ],
    },
  };