# Raithu Bazar: SEO keywords

These keywords come from your catalogue and farmers. They have **not** been checked against search
volumes. Before spending money on them, check them in Google Keyword Planner, then in Search Console once the site is live.

Edit them in `src/seo/keywords.js`. Page titles and descriptions sit at the top of each file in `src/pages/`.

## Keywords by page

| Page | Main keyword | Supporting keywords |
|---|---|---|
| Home `/` | farm products from Telangana farmers | Raithu Bazar, The Farmer Product, farm to home Hyderabad, direct from farmers Telangana, know your farmer, rice dals millets spices from farmers, Telangana farmers products |
| What we do `/what-we-do` | farm to home Telangana | farmer brand Telangana, food direct from farmers, farmer groups Telangana, support Telangana farmers, traceable food Hyderabad |
| How we work `/how-we-work` | how food goes from farm to kitchen | farm to kitchen process, traceable rice, rice milling process, batch traceability food, farm to home process |
| Farmers `/farmers` | Telangana farmers | know your farmer, farmer stories Telangana, paddy farmers Suryapet, millet farmers Adilabad, turmeric farmers Nizamabad, chilli farmers Warangal, farmer groups Telangana |
| Products `/products` | farm products Telangana | rice dals millets spices from farmers, farmer products, Telangana rice varieties, traditional grains Telangana |
| Rice `/category/rice` | rice from Telangana farmers | Sona Masoori rice, BPT 5204 rice, Telangana Sona rice, RNR 15048 rice, Sona Masoori brown rice, steam rice, raw rice, parboiled rice |
| Pulses & Dals `/category/pulses` | dals from Telangana farmers | unpolished toor dal, moong dal, chana dal, whole urad, kandi pappu, pesara pappu |
| Grains & Millets `/category/grains` | millets from Telangana farmers | little millet, foxtail millet, ragi flour, white jowar, korralu, samalu, jonnalu |
| Spices `/category/spices` | spices from Telangana farmers | Armoor turmeric powder, Nizamabad turmeric, Teja chilli powder, coriander powder, seedless tamarind |
| Each product | the product name | *variety* rice/dal, *product* from *district*, *product* farmer (made automatically) |
| Each farmer | farmer name + village | farmers in *district*, *crop* farmer *district* (made automatically) |

"Buy online" and "price" keywords are left out on purpose while the site does not sell. People who search those words want
to order, and would leave. The earlier list with those words is kept in `archive/ordering-version-2026-12-24/SEO-KEYWORDS.md`.

## Things to know

1. **Your name is shared.** "Rythu Bazar" / "Raithu Bazar" also means the government farmers' markets in Telangana and
   Andhra Pradesh. Most people who search it want those markets or their daily vegetable prices. Expect easier wins from
   product searches ("Sona Masoori rice", "Armoor turmeric powder") than from the brand name alone.
2. **Google ignores the keywords meta tag.** The site includes it because you asked for keywords, but ranking comes from the
   titles, descriptions, headings, product text and image descriptions, which use the same phrases.
3. **"Organic" is left out** because no product has a verified organic claim. Add it only with a certificate.
4. **Longer product text will help most.** Several products have only a sentence or two. Cooking tips and
   farmer details added in the Django dashboard appear on the site after the next build.

## What the site already does for SEO

- Every public page is saved as complete HTML at build time, so search engines read it without running JavaScript.
- Each page has its own title, description and social preview text.
- Structured data: organization, breadcrumbs, farmer lists and product lists.
- With `VITE_SITE_URL` set: canonical links, `sitemap.xml` and social preview images.

## After launch

1. Add the site to Google Search Console and submit `sitemap.xml`.
2. Look at which searches show your pages, and move the best ones into page titles.
