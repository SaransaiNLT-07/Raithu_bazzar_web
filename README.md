# Raithu Bazar website

React (Vite) website that shows what Raithu Bazar does, how it works, its farmers and its products. It looks like the mobile
app and reads farmers and products from the Django API. There is no ordering, sign-in or payment.

## Run it

Start Django on port 8000 first, then:

    npm install
    npm run dev        # http://localhost:5173

## Build for production

1. In `.env`, set `VITE_API_URL` (live API) and `VITE_SITE_URL` (this site's address).
2. Add the site's address to `DJANGO_CORS_ALLOWED_ORIGINS` on the server.
3. `npm run build` writes the site to `dist/`. The API must be running, because product and farmer pages are saved as HTML.

Build again after adding products, farmers or categories. Changed details refresh in the browser without a rebuild.

Serve each page's own HTML first, then fall back to `200.html`. In nginx:

    location / { try_files $uri $uri/index.html /200.html; }

## Where things are

| What | Where |
|---|---|
| Wording | `src/content/site.js` |
| SEO keywords | `src/seo/keywords.js`, explained in `SEO-KEYWORDS.md` |
| Colours and layout | `src/styles.css` (same colours as the app's `src/theme/index.ts`) |
| Farm photos | `public/images/`; the full-screen home photos are `slides` and the photo row/wall is `photos` in `src/content/site.js` (farmer and product photos come from the Django dashboard) |
| Farmers featured on the home page | `farmers.spotlight` in `src/content/site.js` |
| Earlier version with cart, sign-in and checkout | `archive/ordering-version-2026-12-24/` |
