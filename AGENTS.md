# AGENTS.md — Portfolio Habib Abdul Ghani

## Project
- Static site (HTML/CSS/JS, no build step). Served by **Vercel** at https://habibabdulghani.vercel.app/
- Source repo: https://github.com/Kaga-nim/portofolio — user commits & pushes manually.
- Theme: BootstrapMade "iPortfolio" template; custom styles live at the bottom of `assets/css/main.css`.

## Deployment & SEO
- **Google Search Console**: property `https://habibabdulghani.vercel.app/` verified via HTML file method.
  - Verification file: `google19db72dbca13d576.html` (repo root) — **do not delete or rename**, verification breaks.
- Canonical domain is the Vercel URL — `index.html` canonical/og:url, `robots.txt` sitemap line, and `sitemap.xml` all point to it. Do not revert to `kaga-nim.github.io`.
- After content changes: update `<lastmod>` in `sitemap.xml`, then in Search Console use URL Inspection → Request Indexing.

## Conventions
- Custom component styles go in `assets/css/main.css` (appended sections at bottom), not inline `<style>` in HTML.
- Favicon set: `favicon.ico` (root, 16/32/48), `assets/img/favicon.png` (64×64 source), `apple-touch-icon.png` (180×180), `icon-192/512.png` + `site.webmanifest` (root). All generated from `favicon.png` — update all of them together if the brand mark changes.
- Images for certificates/docs live in `assets/img/` with kebab-case names (e.g. `brin-sertifikat-magang.jpg`).
- Contact section is info-only (no form/map) — reach out via WhatsApp/email/LinkedIn links.
- Visitor counter uses GoatCounter (`GC_CODE = 'habibabdulghani'` in `index.html`); stats API at `api/stats.js` (Vercel serverless, needs `GC_TOKEN` env var).
- Preview locally with `python -m http.server 8000` from repo root.

## Mobile navigation (gotchas)
- Sidebar is off-canvas below 1200px (`left:-100%`), toggled by `.header-toggle` (bottom-right FAB) which adds `.header-show` to `#header` and `.header-open` to `<body>`.
- `.header-open { overflow:hidden }` locks background scroll while menu is open — this is intentional.
- Because of that lock, nav-link clicks CANNOT rely on native anchor jump. `main.js` intercepts `#navmenu a` clicks: closes menu first, then `window.scrollTo({top, behavior:'smooth'})` after ~350ms (sidebar transition is 0.3s). Do not remove this handler or switch back to `scrollIntoView` — it misbehaves on mobile browsers.
- If the page ever feels frozen on mobile, check for a stuck `header-open` class on `<body>`; a resize listener clears it at ≥1200px.
- JS is aggressively cached on phones — after pushing `main.js`/`main.css` changes, tell the user to hard-refresh or test in incognito before assuming a regression.

## Backlog (discussed, not yet done)
- Case studies: add a short "problem → solution → result" line per portfolio project card (user wants this eventually).
- Testimonials section: skipped for now (needs real quotes first).
- Target audience is recruiters/full-time jobs — do NOT add freelance "services" sections.
