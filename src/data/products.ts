/**
 * Product directory. Add a new game or app by adding an entry here and a page
 * under src/pages/. Only include facts that are approved for publication.
 */
export type Product = {
  slug: string;
  name: string;
  storeTitle: string;
  kind: string;
  tagline: string;
  shortDescription: string;
  studio: string;
  href: string;
  supportHref: string;
  privacyHref: string;
  /** Verified public Google Play URL. Leave null until the listing is live. */
  playUrl: string | null;
};

export const simplyloop: Product = {
  slug: 'simplyloop',
  name: 'SimplyLoop',
  storeTitle: 'SimplyLoop: Energy Puzzle',
  kind: 'Puzzle game · Android',
  tagline: 'Rotate. Connect. Illuminate.',
  shortDescription: 'Rotate tiles, connect energy paths and light up 100 relaxing logic puzzles.',
  studio: 'HalfMeteor Games',
  href: '/games/simplyloop/',
  supportHref: '/games/simplyloop/support/',
  privacyHref: '/games/simplyloop/privacy/',
  playUrl: null,
};

export const products: Product[] = [simplyloop];
