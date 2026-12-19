# Swapntech website

Static website for Swapntech, hosted on GitHub Pages at <https://swapntech.github.io/>. It presents Swapntech's products, starting with **SimplyLoop** by HalfMeteor Games, and hosts their support and privacy pages.

Astro (static output) + TypeScript + native CSS. No framework runtime, backend, forms, cookies, analytics or third-party requests. Fonts are self-hosted.

## Local setup

Requires Node 24 (see `.nvmrc`).

```sh
nvm use            # or any Node 24.x
npm ci             # install exactly what package-lock.json records
npm run dev        # http://127.0.0.1:4321
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development server with reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |

Set `ASTRO_TELEMETRY_DISABLED=1` to turn off Astro telemetry.

## Structure

| Route | Source | Notes |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Home and product directory |
| `/games/simplyloop/` | `src/pages/games/simplyloop/index.astro` | Product page |
| `/games/simplyloop/support/` | `src/pages/games/simplyloop/support.astro` | Player support and FAQ |
| `/games/simplyloop/privacy/` | `src/content/simplyloop-privacy.md` | Game privacy policy |
| `/contact/` | `src/pages/contact/index.astro` | Email contact |
| `/privacy/` | `src/content/website-privacy.md` | Website privacy notice |
| `/404.html` | `src/pages/404.astro` | Not-found page |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | Generated at build |
| `/robots.txt`, `/app-ads.txt` | `public/` | Served unchanged from the site root |

- `src/data/site.ts`: origin, publisher, encoded support email, default social image, sitemap routes.
- `src/components/EmailButton.astro`: email buttons. The address never appears in the HTML; it is decoded in the browser only when a visitor presses the button. To change the address, regenerate `emailCode` with the command in `site.ts`.
- `src/data/products.ts`: product facts (names, tagline, studio, Google Play URL).
- `src/layouts/`: `Base` (head, SEO, header, footer) and `Article` (text pages).
- `src/components/`: product card, icons, illustrations.
- `src/assets/simplyloop/`: exact approved artwork; Astro generates resized WebP copies at build time.
- `public/brands/`, `public/og/`: approved files served unchanged.

## Common updates

**Google Play link.** When the listing is public, set `playUrl` in `src/data/products.ts` to the verified store URL. The "Coming to Google Play" labels become download buttons automatically.

**Privacy policy.** Edit `src/content/simplyloop-privacy.md`. Its `status` field controls publication state:

- `status: review` shows a review notice, adds `noindex` and leaves the page out of the sitemap.
- `status: final` removes the notice and makes the page indexable. Use it only once every review note is resolved and the owner has approved publication. The build fails if a `final` policy still contains `[Review note` or `[To be confirmed`.

The website notice in `src/content/website-privacy.md` works the same way. Change its `updated` date when the text changes.

**Adding a product.** Add an entry to `src/data/products.ts`, add its pages under `src/pages/`, put approved artwork in `src/assets/<product>/`, and add its public routes to `sitemapRoutes` in `src/data/site.ts`. Do not create empty or placeholder product pages.

**Approved artwork.** Replace files only with owner-approved originals, keep the same file names where possible, and record the new SHA-256 hashes in `docs/VERIFICATION.md`. Never edit logos or screenshots; Astro produces the optimized copies.

**app-ads.txt.** Contains only the seller record from the AdMob account. Change it only with a record copied from AdMob.

## Deploying to GitHub Pages

Deployment is manual and must be explicitly authorized by the owner.

One-time setup, in the GitHub repository settings:

1. **Settings → Pages → Build and deployment → Source:** select **GitHub Actions**.
2. **Settings → Actions → General:** allow GitHub Actions to run for this repository.

To deploy:

1. Push the reviewed commit to `main` on `swapntech/swapntech.github.io`.
2. Open **Actions → Deploy website → Run workflow** on `main`.
3. Wait for the `build` and `deploy` jobs to finish; the deploy job shows the site URL.
4. Check over HTTPS: `/`, `/games/simplyloop/`, `/games/simplyloop/support/`, `/games/simplyloop/privacy/`, `/contact/`, `/privacy/`, a missing path (should show the 404 page), `/app-ads.txt`, `/robots.txt` and `/sitemap.xml`.

The workflow (`.github/workflows/deploy.yml`) builds with Node 24 from the committed lockfile and has only `contents: read`, `pages: write` and `id-token: write` permissions.

## Publication gates

Do not deploy until all of these are resolved:

- **SimplyLoop privacy policy** is final (`status: final`): owner-approved 19 December 2026, effective 21 December 2026. When the game's data practices change (for example production ads going live, or adding Play Age Signals), update the policy and its effective date before shipping that change.
- **Google Play link:** the listing is not public yet, so the site shows "Coming to Google Play". When it is live, set `playUrl` in `src/data/products.ts` and redeploy.
- **Owner review** of the site design and copy, including the website privacy notice.
- **Owner authorization** to push to the public repository and run the deployment.

Separate from the website: the in-game privacy link, Play Console listing and Data safety, and AdMob app-ads.txt verification.

Never commit credentials, private review material, Git bundles or game source.
