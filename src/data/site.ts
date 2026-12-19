/** Site-wide facts. Change values here, not in individual pages. */
export const site = {
  origin: 'https://swapntech.github.io',
  name: 'Swapntech',
  /** Publisher name exactly as confirmed for legal and store use. */
  publisher: 'swapntech',
  defaultDescription: 'Independent games and software from Swapntech.',
  /** Default social card: approved SimplyLoop feature graphic (exact bytes, public/og/). */
  ogImage: { path: '/og/simplyloop-feature-graphic.png', width: 1024, height: 500, alt: 'SimplyLoop — Rotate. Connect. Illuminate.' },
} as const;

/**
 * The support address is never written into the HTML, so simple scrapers cannot
 * read it. It is stored reversed and XOR-encoded (key 23) and only decoded in the
 * browser when a visitor presses an email button (see EmailButton.astro and the
 * script in Base.astro). To change the address, regenerate this array with:
 *   node -e 'console.log(JSON.stringify([..."new@address"].reverse().map(c=>c.charCodeAt(0)^23)))'
 */
export const emailCode = [122,120,116,57,120,120,127,118,110,87,127,116,114,99,121,103,118,96,100];

/**
 * Indexable routes for /sitemap.xml. A page left out here is still served,
 * but is not advertised to crawlers (e.g. a policy still in review).
 */
export const sitemapRoutes = ['/', '/games/simplyloop/', '/games/simplyloop/support/', '/contact/', '/privacy/'];
