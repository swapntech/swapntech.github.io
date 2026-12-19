# Verification record

## RP-05 website implementation, 19 December 2026

Local verification only. Not deployed; public HTTPS behaviour is not verified.

**Environment:** Node 24.12.0, Astro 7.5.2, clean `npm ci` from the committed lockfile. No lint or type-check script is configured.

**Build:** `npm run build` succeeds. 7 HTML pages plus `sitemap.xml`; 20 WebP image derivatives; `dist/` is 1.6 MB.

**Browser checks** (headless Chromium, `dist/` served on 127.0.0.1): 346/346 passed.

- 7 routes at 1440, 820, 390 and 320 px: HTTP 200, one `h1`, no horizontal overflow, all images load and have `alt`, `width` and `height`.
- Heading levels do not skip. Canonical URLs use `https://swapntech.github.io`. Every page has a title, description, Open Graph and Twitter card tags, and a favicon.
- The SimplyLoop privacy policy (review status) and 404 are `noindex`, have no canonical and are not in the sitemap. All other routes are indexable.
- JSON-LD parses and has no ratings, offers, prices or download counts.
- All internal links return 200, in-page anchors exist, and external links use HTTPS.
- Keyboard: the first Tab reaches the skip link, which moves focus to main content. Tabbed elements show a visible outline, and FAQ items open with Enter.
- Reduced-motion preference disables animation.
- No cookies, no web storage, no console or page errors, and no requests to any other origin.
- `/app-ads.txt` and `/robots.txt` are served as `text/plain` without HTML; `/sitemap.xml` is XML. `robots.txt` allows crawling and points to the sitemap.

**Contrast:** text colour pairs checked against WCAG AA (4.5:1). The muted text colour was darkened to pass (5.3:1 on the page background). This is not a full accessibility audit; no screen reader or real-device testing was done.

**Deploy output:** contains no evidence files, Git bundles, Markdown sources, scripts, credentials or game source. The game privacy page contains "Review note" text because it is the approved review draft.

## Approved artwork (SHA-256)

All files are byte-identical to the owner-approved sources.

| File | SHA-256 |
| --- | --- |
| `src/assets/simplyloop/screenshots/01-SimplyLoop.png` | `5bfceb8881ada310b754e4d5910d4aaddb9efd813b188271da266b89aa315e1d` |
| `src/assets/simplyloop/screenshots/02-SimplyLoop.png` | `7a96a8ff7d702c5664537e2ff02625e7c5eabda9f4de5b9bfa4e08d564d7b3b7` |
| `src/assets/simplyloop/screenshots/03-SimplyLoop.png` | `97c19b6b7f3b52c56b0ff7a6c451c335487f73207c271a66a94f7cbde5344e19` |
| `src/assets/simplyloop/screenshots/04-SimplyLoop.png` | `416ab0cbcef610035349c270ebd98b014f3fc44c3db48a169d760a1dac40f826` |
| `src/assets/simplyloop/screenshots/05-SimplyLoop.png` | `2d35ecfbaa820bc6f365912a5d87d709ee8840db3d321c29e30069fe3745dcd2` |
| `src/assets/simplyloop/screenshots/06-SimplyLoop.png` | `c0d580d267e09533303ce54aa4da7eb1ed96fb164fa0f624e867a792a0b3d28b` |
| Feature graphic 1024×500 (`src/assets/…`, `public/og/…`) | `581123821dbd7169de3769c3f8e73b322cabe45b5564e8c762b0ecdc79b22266` |
| Play icon 512×512 (`src/assets/…`, `public/brands/simplyloop/…`) | `c21ff482ea8a33bbfda8a35e24513b56b30f6c6b1d486e2e4873ae9a9b547a58` |

Sources: `SimplyLoop-Play-Store-Artwork-v1.zip` (SHA-256 `25377f3dbc613b440724a4c07a4c93472ba533608a1cd2d0df45664eff16ae40`). The feature graphic and icon hashes match the RP-04 acceptance record. The six screenshots match the separately delivered V4 set. The SimplyLoop wordmark, symbol and font licence match the A01 identity archive (`6b3ce541…`), and the HalfMeteor logos are unchanged from the accepted website baseline.

## Privacy policy integration

**Policy finalized (2026-12-19, third batch).** The owner approved publication of the whole policy. The two remaining review notes (Unity diagnostics and SDK disclosures; regional teen and consent handling) were removed on owner approval and risk acceptance, not on new technical evidence; the paragraphs they followed are hedged ("may process", "may apply"), so they make no unverified claim. `status: final`: no notice, no `noindex`, canonical present, page listed in the sitemap.

**Privacy and email update (2026-12-19, second batch).** Effective date set to 21 December 2026; the duplicate "Review draft" line was removed because the page shows the same notice while `status: review`. Owner approved the policy on 19 December 2026; this adopts the support-correspondence retention practice, so that review note was removed. The two remaining review notes (Unity diagnostics and SDK disclosures; regional teen and consent handling) need technical evidence and are unchanged. The contact line in section 11 now uses an email button instead of a printed address. A build guard rejects `status: final` while any review note or placeholder remains (tested: the build fails). The support address no longer appears in any built HTML or in JSON-LD; it is decoded in the browser on button press. Targeted Playwright check: 48/48 pass (contact, support and both privacy pages at 320 px, with and without JavaScript: address absent from source, buttons reveal the correct address and a `mailto:` link with a subject, no-JS note shown, no overflow, no console errors). The earlier 346-check run was not repeated.

`src/content/simplyloop-privacy.md` was the owner-approved `simplyloop-privacy-policy.md` (SHA-256 `0ff2013a17e82b42437ebc5b32fa3d76c549cbf3b02a1420f897306159a0b68d`). The body is identical; only the top heading moved into the `title` field. It remains `status: review` because the approved text itself is marked as a review draft with open review notes.
