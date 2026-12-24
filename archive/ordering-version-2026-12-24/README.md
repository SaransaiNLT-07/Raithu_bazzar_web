# Raithu Bazar website

React (Vite) shop front for the Raithu Bazar Django API. Copy comes from the "Website Content & Customer Journey" guide.

## Run it

Start Django on port 8000 first, then:

    npm install
    npm run dev        # http://localhost:5173

## Build for production

1. In `.env`, set `VITE_API_URL` (live API) and `VITE_SITE_URL` (this site's address).
2. Add the site's address to `DJANGO_CORS_ALLOWED_ORIGINS` on the server.
3. `npm run build` writes the site to `dist/`. The API must be running, because product and farmer pages are saved as HTML.

Build again after adding products, farmers or categories. Prices and stock refresh in the browser without a rebuild.

Serve each page's own HTML first, then fall back to `200.html`. In nginx:

    location / { try_files $uri $uri/index.html /200.html; }

## Where things are

| What | Where |
|---|---|
| Wording | `src/content/journey.js` |
| SEO keywords | `src/seo/keywords.js`, explained in `SEO-KEYWORDS.md` |
| Colours and layout | `src/styles.css` |
| Farmer character | `src/components/Farmer.jsx` |
| Payment (Razorpay goes here) | `Payment` in `src/pages/Checkout.jsx` |
