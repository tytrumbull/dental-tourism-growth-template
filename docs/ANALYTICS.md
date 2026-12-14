# Analytics and conversion tracking

Nothing loads until an ID is configured. All IDs can be set in `site.config.ts` or as Netlify environment variables.

## Recommended setup: Google Tag Manager

Set only `PUBLIC_GTM_ID`. Configure GA4, Google Ads and Meta inside GTM. The site pushes these events to the `dataLayer`:

| Event | When |
|---|---|
| `phone_click` | Any `tel:` link is clicked |
| `whatsapp_click` | A WhatsApp link is clicked |
| `cta_click` | A "Request a consultation" button is clicked |
| `consultation_request` | The thank-you page loads (after a HighLevel form redirect), once per session |
| `booking_confirmed` | The booking-confirmed page loads (after a HighLevel calendar redirect), once per session |

Each event includes `page_path` and `page_language`. No personal or clinical data is ever included.

In GTM, create a Custom Event trigger for each, then GA4 event tags and Google Ads conversion tags as needed. Mark `consultation_request` and `booking_confirmed` as key events in GA4.

## Without GTM

- `PUBLIC_GA4_ID` loads GA4 via gtag.js.
- `PUBLIC_GOOGLE_ADS_ID` (AW-XXXXXXX) plus the conversion labels `PUBLIC_GADS_LABEL_CONSULT`, `_BOOKING`, `_CALL`, `_WHATSAPP` send Google Ads conversions directly.
- `PUBLIC_META_PIXEL_ID` loads the Meta Pixel and sends `Lead` on consultation and `Schedule` on booking.

Do not set GTM and these at the same time, or events will be counted twice.

## Attribution

`src/scripts/site.ts` stores first-touch and last-touch campaign data in the visitor's browser (UTMs, gclid, gbraid, wbraid, fbclid, msclkid, referrer, landing page) and passes it into HighLevel embeds. Enable **auto-tagging** in Google Ads so `gclid` is present.

## Search Console

Set `PUBLIC_GSC_VERIFICATION` to the content value of Google's HTML-tag verification, or verify by DNS. Submit `/sitemap-index.xml` after indexing is switched on.
