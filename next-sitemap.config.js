/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://nataliecervantes.com',
  generateRobotsTxt: true,
  sitemapSize: 5000,
  // Link-preview images are served as routes, but they aren't pages.
  exclude: ['/opengraph-image*', '/twitter-image*'],
};
