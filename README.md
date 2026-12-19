# Swapntech website — local-only review (WEB-02–04)
Astro static site for the organization-level root URL. This is a PRIVATE review candidate, not an authorized public release. No remote configured and no deployment workflow. Never push unapproved branding, drafts, or assets to the public repository.

## Local preview
Use Node 24 (tested version recorded in evidence). From this directory:
```sh
npm ci
ASTRO_TELEMETRY_DISABLED=1 npm run dev
```
Open the localhost address reported by Astro. Production build: `ASTRO_TELEMETRY_DISABLED=1 npm run build`; then `ASTRO_TELEMETRY_DISABLED=1 npm run preview`. Alternatively the built `dist` can be locally served with `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist` (root-relative routes need an HTTP server).

## Intent
Native CSS, static layouts, no runtime framework or external requests. Exact brand PNGs copied from validated archives; no artwork modification. Review copy is proposed, not GC-N06-approved. The actual public game store link, screenshots, contact details and legal policies are pending; no fabricated link or policy. Privacy routes are explicit placeholders. Optional terms and app-ads.txt intentionally absent. Robots and meta noindex are preview safeguards only, not access protection.

## Release gates
GC-N02 trademark clearance, owner visual/content approval, GC-N06 listing material, WEB-05 privacy evidence/publisher/contact, then explicit WEB-06 public deployment. Review GitHub Pages free usage terms, Actions permissions and HTTPS. Keep actual seller record and Play Console handoff separate; do not enable production ads. No game code modifications.

## Scope
Routes: /, /games/simplyloop/, /games/simplyloop/support/, /games/simplyloop/privacy/, /contact/, /privacy/, /404.html. Shared base/Article/Resource components. `evidence/` has asset hashes, provenance and verification. No additional CI.
