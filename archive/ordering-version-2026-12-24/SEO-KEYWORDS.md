# Raithu Bazar: SEO keywords

These keywords come from your real catalogue, farmers and delivery area. They have **not** been checked against search
volumes. Before spending money on them, check them in Google Keyword Planner, then in Search Console once the site is live.

Edit them in `src/seo/keywords.js`. Page titles and descriptions sit at the top of each file in `src/pages/`.

## Keywords by page

| Page | Main keyword | Supporting keywords |
|---|---|---|
| Home `/` | farm direct groceries Hyderabad | Raithu Bazar, buy rice online Hyderabad, farmer products online, farm to home delivery Hyderabad, buy directly from farmers, Telangana farmers products, dals and millets online, know your farmer |
| Meet your farmer `/farmers` | Telangana farmers | buy directly from farmers, know your farmer, farmer stories Telangana, paddy farmers Suryapet, millet farmers Adilabad, turmeric farmers Nizamabad, farm to home |
| Shop `/products` | farm products online | buy farm products online Hyderabad, rice dal millets spices online, groceries direct from farmers, farmer products online |
| Rice `/category/rice` | buy rice online Hyderabad | Sona Masoori rice, BPT 5204 rice, Telangana Sona rice, RNR 15048 rice, Sona Masoori brown rice, raw rice 5 kg, steam rice 25 kg, rice direct from farmers |
| Pulses & Dals `/category/pulses` | buy dal online Hyderabad | unpolished toor dal, moong dal, chana dal, whole urad, pulses direct from farmers, kandi pappu, pesara pappu |
| Grains & Millets `/category/grains` | buy millets online Hyderabad | little millet, foxtail millet, ragi flour, white jowar, korralu, samalu, jonnalu, millets from Telangana farmers |
| Spices `/category/spices` | buy spices online Hyderabad | Armoor turmeric powder, Teja chilli powder, coriander powder, seedless tamarind, Nizamabad turmeric, farm spices online |
| Each product | the product name | buy *product* online, *product* price, *product* + pack size, *product* from *district* (made automatically) |
| Each farmer | farmer name + village | farmers in *district*, *crop* farmer *district* (made automatically) |

Basket, sign-in, checkout and order pages are kept out of search results on purpose.

## Things to know

1. **Your name is shared.** "Rythu Bazar" / "Raithu Bazar" also means the government farmers' markets in Telangana and
   Andhra Pradesh. Most people who search it want those markets or their daily vegetable prices. Expect easier wins from
   product searches ("Sona Masoori rice 5 kg", "Armoor turmeric powder") than from the brand name alone.
2. **Google ignores the keywords meta tag.** The site includes it because you asked for keywords, but ranking comes from the
   titles, descriptions, headings, product text and image descriptions, which use the same phrases.
3. **"Organic" is left out** because no product has a verified organic claim. Add it only with a certificate.
4. **Longer product text will help most.** Several products have only a sentence or two. Cooking tips and
   farmer details added in the Django dashboard appear on the site after the next build.

## What the site already does for SEO

- Every public page is saved as complete HTML at build time, so search engines read it without running JavaScript.
- Each page has its own title, description and social preview text.
- Structured data: organization, breadcrumbs, product lists, and product price, stock and rating.
- With `VITE_SITE_URL` set: canonical links, `sitemap.xml` and social preview images.

## After launch

1. Add the site to Google Search Console and submit `sitemap.xml`.
2. Look at which searches show your pages, and move the best ones into page titles.
