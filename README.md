# IV77 — Next.js

The former static HTML site rebuilt on Next.js (App Router, TypeScript) and exported
back to plain static HTML, so hosting does not change.

## Commands

```bash
npm install
npm run dev     # development server -> http://localhost:3000
npm run build   # static export into out/
npm start       # serve the built out/ folder -> http://localhost:3000
```

Open `http://localhost:3000` in a browser — do **not** double-click
`out/index.html`, because the page loads its CSS and JS from absolute `/_next/...`
paths that only resolve over HTTP. `next start` is not used here: with
`output: "export"` there is no Node server to start, so `npm start` runs
`scripts/serve-static.mjs`, a dependency-free static file server for `out/`.

`npm run build` writes the deployable site to `out/`. Upload that directory to
Cloudflare Pages / Netlify (build command `npm run build`, output directory `out`)
or to an Apache document root — `public/.htaccess` and `public/_headers` are copied
into the export and carry the original caching and security-header rules.

## Layout

| Path | What it holds |
| --- | --- |
| `app/layout.tsx` | `<html>` shell, site-wide metadata, header/footer/scroll-to-top |
| `app/page.tsx` | Home page (`/`) including screenshot gallery |
| `app/about-us/`, `app/contact-us/`, `app/disclaimer/`, `app/privacy-policy/` | Inner pages |
| `app/globals.css` | The original stylesheet, unchanged |
| `components/` | Header, footer, scroll-to-top, gallery lightbox, download button, page logo |
| `lib/site.ts` | Site URL, nav items, download/affiliate link |
| `public/img/` | Images (previously `img/`) |
| `legacy/` | The original hand-written HTML files, kept for reference |

URLs use trailing slashes (`/about-us/`) so they match the canonical tags the old
site published. Per-page `<title>`, description, canonical, Open Graph, and Twitter
tags are declared through the Next.js Metadata API in each `page.tsx`.

Interactive parts (mobile menu, scroll-to-top, gallery lightbox with keyboard
navigation and focus trapping) are client components that reproduce the behaviour
of the original inline scripts.
"# games" 
