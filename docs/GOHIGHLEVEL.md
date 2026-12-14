# Connecting GoHighLevel

The site is ready for HighLevel forms, calendars, External Tracking and number-pool DNI. Nothing connects until you add the IDs, and nothing is simulated before that: the site shows labelled placeholders.

Every value can go in `src/config/site.config.ts` (committed) or as a Netlify environment variable (per deploy). Environment variables win. After changing Netlify variables, trigger a new deploy.

## 1. Consultation form

1. In the HighLevel sub-account: **Sites → Forms → Builder**. Build an English form and a Spanish form (or one form if you prefer).
2. Recommended fields: first name, last name, email, phone, country, treatment of interest, travel window, message, consent checkbox. **Do not add fields for medical history, X-rays or diagnoses.**
3. Add hidden fields named `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`, `gbraid`, `wbraid`, `fbclid`, `referrer`, `landing_page`, `page_url`. Set each hidden field's **Query Key** to the same name. The site passes these to the form as URL parameters, and HighLevel fills hidden fields whose query key matches.
4. In the form's **Options**, set the on-submit action to **Redirect to URL**:
   - English: `https://YOURSITE/thank-you/`
   - Spanish: `https://YOURSITE/es/gracias/`
   The thank-you page fires the `consultation_request` conversion.
5. Click **Integrate → Embed**. In the embed code, find `/widget/form/XXXXXXXX`. That ID is all you need.
6. Set `PUBLIC_GHL_FORM_CONSULT_EN` and `PUBLIC_GHL_FORM_CONSULT_ES` (or `ghl.forms.consultation.en` / `.es`).

If the agency uses a white-label domain, check the embed code's base URL and set `PUBLIC_GHL_EMBED_BASE` and `PUBLIC_GHL_EMBED_SCRIPT` to match.

## 2. Booking calendar (optional)

1. **Calendars → Calendar settings**, create a video consultation calendar.
2. In the calendar's confirmation settings, redirect to `https://YOURSITE/booking-confirmed/` (Spanish: `/es/cita-confirmada/`). That page fires `booking_confirmed`.
3. Copy the calendar ID from its embed code (`/widget/booking/XXXXXXXX`) into `PUBLIC_GHL_CALENDAR_EN` / `_ES`.
4. The calendar appears on the Contact page under the form.

## 3. External Tracking (page views and attribution)

1. **Settings → External Tracking**. Copy the script.
2. From the script, take the `src` URL and the `data-tracking-id` (starts with `tk_`).
3. Set `PUBLIC_GHL_TRACKING_SRC` and `PUBLIC_GHL_TRACKING_ID`.
4. The site loads the script directly before `</body>`, as HighLevel recommends. Do not also add it through Google Tag Manager: GTM can strip the `data-tracking-id` attribute.
5. Use HighLevel's validation in the External Tracking screen to confirm it is detected.

## 4. Call tracking with DNI (number pool)

HighLevel number pools swap the phone number shown on the website for a tracking number, based on where the visitor came from.

1. **Settings → Phone Numbers → Number Pools → Add Number Pool**, choose **Visitor Activity**, and pick which visitors to track (all visitors is the usual choice). Note that pool numbers are billed like any other HighLevel number: confirm costs before creating the pool.
2. Set the forwarding number to the clinic's real line.
3. Open the pool's menu → **Number Pool Info** and copy the **swapping number** and the **script snippet**.
4. Set:
   - `PUBLIC_PHONE_DISPLAY` = the swapping number, **written exactly as HighLevel shows it**
   - `PUBLIC_PHONE_E164` = the same number in `+1...` / `+52...` format
   - `PUBLIC_GHL_DNI_SNIPPET` = the whole `<script>...</script>` snippet
5. The site prints the snippet in the `<head>` of every page, and every phone link (header, mobile bar, contact blocks) uses the configured number in both the visible text and the `tel:` link, which is what the swap script looks for.

HighLevel's documentation notes that for 10-digit US numbers the swap script recognizes the formats `111-222-3333`, `111.222.3333` and `(111) 222-3333`. Use one of these for US/Canadian numbers. For Mexican numbers, test the swap before relying on it.

## 5. WhatsApp

Set `PUBLIC_WHATSAPP_NUMBER` to digits only with country code (Mexico: `52` + the 10-digit number, e.g. `529841234567`; test the link once). WhatsApp clicks are tracked as `whatsapp_click`. WhatsApp conversations are not attributed inside HighLevel unless the clinic connects WhatsApp to HighLevel separately.

## Testing checklist

- [ ] Visit the site with `?utm_source=test&utm_medium=cpc&utm_campaign=dni-test&gclid=TEST123`
- [ ] Submit the form with a test contact. In HighLevel, check the contact's attribution and hidden fields.
- [ ] Confirm the redirect lands on the thank-you page in the right language.
- [ ] With DNI active, confirm the number in the header and mobile bar changes, and that calling it rings the clinic.
- [ ] Check HighLevel's call report shows the source.
- [ ] Repeat in Spanish (`/es/contacto/`).
