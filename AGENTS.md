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
- Images for certificates/docs live in `assets/img/` with kebab-case names (e.g. `brin-sertifikat-magang.jpg`).
- Contact section is info-only (no form/map) — reach out via WhatsApp/email/LinkedIn links.
- Visitor counter uses GoatCounter (`GC_CODE = 'habibabdulghani'` in `index.html`); stats API at `api/stats.js` (Vercel serverless, needs `GC_TOKEN` env var).
- Preview locally with `python -m http.server 8000` from repo root.
