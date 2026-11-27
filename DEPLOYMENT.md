# Deploying KenLuxe Hair Extensions

This folder is a **100% self-contained static website** (no build step or Node.js required on the server) and is pre-configured for **Vercel**, **Netlify**, **Cloudflare Pages**, **GitHub Pages**, and **cPanel / Apache shared hosting**.

## Included Hosting & SEO Files
- `vercel.json` — Clean URLs, security headers, asset caching, and `noindex` protection on `/admin`.
- `netlify.toml` — Security headers, asset caching, and redirects for Netlify / Cloudflare Pages.
- `.htaccess` — HTTPS redirect, GZIP compression, browser caching, security headers, and custom `404.html` for cPanel / Apache hosts.
- `robots.txt` & `sitemap.xml` — Search engine crawl directives & XML sitemap (excludes `admin.html`).
- `favicon.svg` & `site.webmanifest` — Brand favicon and mobile web app manifest.
- `404.html` — Branded luxury fallback page.

## Quick Hosting Options

### Option 1: Netlify Drop (Fastest — 30 seconds)
1. Go to https://app.netlify.com/drop
2. Drag and drop either the entire `kenluxe-hair` folder or `kenluxe-hair-host-ready.zip`.
3. Connect your custom domain (e.g., `kenluxehair.com`) in **Domain Management**.

### Option 2: Vercel (Recommended for Custom Domain & Global Edge CDN)
1. Push this folder to GitHub (or install Vercel CLI and run `vercel --prod` inside `kenluxe-hair`).
2. `vercel.json` automatically configures clean URLs, caching, and headers.
3. Add your domain under **Project Settings → Domains**.

### Option 3: cPanel / Namecheap / Hostinger / GoDaddy Shared Hosting
1. Open **cPanel → File Manager → `public_html/`**.
2. Upload `kenluxe-hair-host-ready.zip` and click **Extract** directly inside `public_html/`.
3. `.htaccess` automatically enforces HTTPS, enables compression, and routes 404s to `404.html`.

## Before Going Live Checklist
1. **Custom Domain:** If your final domain is not `https://kenluxehair.com`, find-and-replace `https://kenluxehair.com` in `sitemap.xml`, `robots.txt`, and the `<link rel="canonical">` / `og:` tags in the HTML files.
2. **Admin Password:** Visit `/admin.html`, log in with `admin@kenluxehair.com` / `KenLuxe2026!`, and immediately update your password under **Inquiries & Settings**.
3. **Google Search Console:** Submit `https://YOUR-DOMAIN/sitemap.xml` in Google Search Console after publishing.
