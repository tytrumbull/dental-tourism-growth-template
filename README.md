# Dental Tourism Growth: website template

A bilingual (English / Mexican Spanish) website template for dental clinics that serve international patients, built by Qonda Digital and BlueBot. The demo brand is **Riviera Dental Studio**, a fictional clinic in Playa del Carmen.

- **Stack:** Astro 7, TypeScript, plain CSS. Static output, hosted on Netlify.
- **Leads:** GoHighLevel forms, calendars, external tracking and DNI call tracking.
- **Blog:** Markdown content collection, with a Baby Love Growth webhook that opens pull requests for review.
- **No CRM, no WordPress, no database.**

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check, then build to dist/
```

Node 22 or newer.

## Where things live

| What | Where |
|---|---|
| **Everything clinic-specific** (name, contact, colours, dentists, prices, photos, GHL, analytics, indexing) | `src/config/site.config.ts` |
| Page URLs in both languages | `src/i18n/routes.ts` |
| Shared interface text | `src/i18n/ui.ts` |
| Treatment page content | `src/data/treatments.ts` |
| FAQs | `src/data/faqs.ts` |
| Long guides (dental tourism, trip planning) | `src/data/guides.ts` |
| Page layouts | `src/views/*.astro` |
| Blog articles | `src/content/blog/{en,es}/*.md` |
| Photos | `src/assets/photos/` |
| GoHighLevel and analytics components | `src/components/integrations/` |
| Attribution and conversion tracking script | `src/scripts/site.ts` |
| Baby Love Growth webhook | `netlify/functions/blg-webhook.mts` |

## Guides

- [Customizing for a new clinic](docs/CUSTOMIZING.md): the one-hour checklist
- [GoHighLevel forms, calendars and DNI](docs/GOHIGHLEVEL.md)
- [Analytics and conversion tracking](docs/ANALYTICS.md)
- [Baby Love Growth blog automation](docs/BABYLOVEGROWTH.md)
- [Deployment (GitHub + Netlify)](docs/DEPLOYMENT.md)
- [Compliance checklist before going live](docs/COMPLIANCE.md)

## Rules for anyone editing this site (people or AI assistants)

1. Clinic facts go in `site.config.ts`, never hard-coded in pages.
2. Never invent prices, qualifications, licence numbers, reviews, success rates or accreditations. Leave a `[placeholder]`.
3. Never collect medical history, X-rays or diagnoses through the website.
4. Never send names, emails, phone numbers or clinical details to analytics or ad platforms.
5. Every page exists in English and Spanish. Add new pages to `src/i18n/routes.ts` with both slugs.
6. Spanish copy should read naturally to Mexican readers (tú, Mexican terms such as *cédula profesional*, *factura*), not as a literal translation.
