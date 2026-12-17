# Cayo Azul Pool Co. (demo)

Portfolio demo: a bilingual (English `/`, Spanish `/es/`) website for a **fictional** Miami pool service company, built by Douglas BuShea.

**All data is fictional.** The business, phone, email, address, license text, reviews and prices are samples. The before/after images are illustrations. The quote form sends and stores nothing.

## Run it

Requires Node 22.23.4 or newer.

```sh
npm ci
npm run dev      # local dev server
npm run build    # static output in dist/
npm run preview  # serve the build (does not apply public/_headers)
```

## How it's built

- Astro static output and Tailwind CSS v4. Fonts are self-hosted through Fontsource; all artwork is inline SVG.
- All copy for both languages: `src/i18n/content.ts`. Both pages render `src/components/HomePage.astro`.
- The only client JavaScript is `src/scripts/site.ts` (sliders, mobile menu, demo form).
- `public/_headers` sets the CSP, other security headers and caching on Cloudflare Pages. It allows no inline scripts or styles, so avoid `style="..."` attributes.
- `package.json` overrides `css-what` to a patched version because of an `npm audit` advisory. Remove the override once Astro's dependencies pick it up.

## Before publishing

- `site` in `astro.config.mjs` is a placeholder domain. It feeds the canonical, hreflang and Open Graph URLs.
- The site is kept out of search on purpose, with a `noindex` tag and `robots.txt`.
