# Soorya Bookshop & Gift Center — Next.js storefront

Next.js 15 (App Router) + React 19, plain JavaScript. No backend: the cart lives in the browser and orders are sent through WhatsApp (071 190 5625).

## Run
```bash
npm install
npm run dev          # http://localhost:3000
npm run photos       # optional: download all product photos into /public (then served locally)
npm run build && npm start
```

## Env (copy .env.example to .env.local)
- `NEXT_PUBLIC_SITE_URL` – your live domain (sitemap, canonical, JSON-LD)
- `NEXT_PUBLIC_LOCAL_PHOTOS=1` – use /public photos instead of hotlinking sooryabookshop.com.lk (`npm run photos` sets this for you)

## FM Ganganee (Sinhala)
FM Ganganee is a legacy (non-Unicode) font. Put `FMGanganee.ttf` in `public/fonts/`. Elements with class `si` (component `<Si>`) use it first and fall back to Noto Sans Sinhala. Text must be typed in FM-encoding to render as Sinhala with this font; normal Unicode Sinhala shows in the fallback font.

## Edit content
- Products: `data/products.json` (id, slug, name, category slug, price, was, options, image filename)
- Categories: `lib/categories.js`; kits: `lib/kits.js`; services: `lib/services.js`
- Contact, hours, branches, WhatsApp number: `lib/site.js`
- Logo: `components/Logo.js` (own SVG mark; replace with the shop's real logo file if wanted)

## Deploy
Push to GitHub and import in Vercel; set the env vars above.
