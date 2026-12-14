# Customizing the template for a new clinic

Target: about one hour, once the clinic has sent its information.

## Before you start, collect from the clinic

- Clinic name, legal name (razón social), address, opening hours
- Main phone number and WhatsApp number
- Dentist names, roles, short bios, qualifications and *cédula profesional* numbers
- Verified starting prices in USD (in writing), or agreement to show "To be confirmed"
- Photos: hero, clinic interior, consultation, one per dentist, local/travel
- Logo or preferred wordmark, brand colours if they have them
- COFEPRIS advertising permit number (if they have one) and the name of the clinical reviewer
- Privacy officer email

## 1. Create the repository (5 min)

On GitHub, use **Use this template** (or duplicate the repo) and name it after the clinic. Clone it.

## 2. Edit `src/config/site.config.ts` (20 min)

Work top to bottom:

1. `clinic`: name, legal name, address, hours, description in both languages.
2. `contact`: phone (`display` and `e164`) and WhatsApp number (digits only, with country code).
3. `brand.colors`: replace the five core colours. Keep text-on-background contrast at 4.5:1 or better.
4. `dentists`: one entry per dentist. Leave `qualifications` and `licence` empty until verified.
5. `treatments`: set `enabled: false` to hide a treatment everywhere (menus, grids, cost table, sitemap). Enter `priceFromUSD` only for confirmed prices and set `pricesLastVerified` to the date.
6. `compliance`: COFEPRIS permit, clinical reviewer, privacy email.
7. Leave `ghl` and `analytics` empty for now (see their guides).

## 3. Replace photos (10 min)

Drop the clinic's photos into `src/assets/photos/` using the same file names, or add new files and change the imports at the top of `site.config.ts`. Large JPGs are fine: Astro resizes and converts them to WebP at build time. Update the `alt` text for each photo in both languages.

## 4. Review copy (15 min)

- Search the project for `[` to find every remaining placeholder.
- Treatment pages: `src/data/treatments.ts`. Adjust to how this clinic actually works (number of visits, techniques).
- The clinic name appears automatically. City-specific text (Playa del Carmen, Cancún airport) is in `src/views/Home.astro`, `src/data/guides.ts` and the blog posts. Update it for a clinic in another city.
- Delete or replace the demo blog posts in `src/content/blog`.

## 5. Go live

1. In Netlify, set environment variables:
   - `PUBLIC_SITE_URL` = the real domain, e.g. `https://www.clinicname.com`
   - `PUBLIC_DEMO_MODE` = `false`
   - `PUBLIC_ALLOW_INDEXING` = `true`
2. In `netlify.toml`, delete the `X-Robots-Tag = "noindex, nofollow"` header line.
3. Complete `docs/COMPLIANCE.md`.
4. Connect GoHighLevel and analytics.
5. Add the domain in Netlify, then submit `https://domain/sitemap-index.xml` in Google Search Console.

## Adding a page

1. Add a key with both slugs to `routes` in `src/i18n/routes.ts`.
2. Create a view in `src/views/` and add a branch for it in `src/pages/[...slug].astro`.
3. Link it from the header, footer or relevant pages.
