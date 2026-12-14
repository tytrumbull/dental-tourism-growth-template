# Compliance checklist before a real clinic goes live

This template is designed not to invent claims, but a real deployment still needs professional review. This is a checklist, not legal advice.

## Mexico

- [ ] **Advertising of health services (COFEPRIS).** Confirm with the clinic whether its online advertising requires a COFEPRIS advertising permit or notice, and show the permit number in the footer (`compliance.cofeprisAdPermit`).
- [ ] **Dentist credentials.** Every dentist shown has a verified *cédula profesional*. Specialty claims (e.g. "implantologist", "prosthodontist") match a registered specialty credential.
- [ ] **Privacy notice (aviso de privacidad).** The template in `src/views/Privacy.astro` is reviewed and completed by a lawyer under the current Mexican personal data protection law, including the controller's details, purposes, transfers, ARCO procedure and any international transfers (HighLevel, Netlify, Google, Meta).
- [ ] **Sensitive data.** The website does not collect health information. If the clinic collects X-rays or medical history later, it does so through a separate secure process with express written consent.
- [ ] **Prices.** Any published price is confirmed in writing by the clinic, states currency and what it includes, and has `pricesLastVerified` set.

## Patients from the US and Canada

- [ ] Consider whether a cookie/consent banner is needed for the analytics and ad tools the clinic enables, based on its legal advice.
- [ ] Avoid language that implies a guaranteed result or compares outcomes with other countries without evidence.

## Content

- [ ] All treatment pages, FAQs and blog articles reviewed by a licensed dentist; reviewer name shown.
- [ ] No testimonials unless real, consented and verifiable. Prefer linking to Google reviews.
- [ ] No before/after photos unless real, consented, unedited and compliant with local rules.
- [ ] Remove every `[placeholder]` (search the project for `[`).
