import site from '../config/site.config';
import type { Locale } from '../config/types';
import { absoluteUrl, isReal } from '../lib/helpers';
import { pathFor } from '../i18n/routes';

/** schema.org Dentist for the clinic. Placeholder values are omitted, never published. */
export function clinicSchema(locale: Locale) {
  const a = site.clinic.address;
  const address: Record<string, string> = { '@type': 'PostalAddress', addressLocality: a.city, addressRegion: a.region, addressCountry: a.countryCode };
  if (isReal(a.street)) address.streetAddress = a.street;
  if (isReal(a.postalCode)) address.postalCode = a.postalCode;
  const s: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': absoluteUrl('/#clinic'),
    name: site.clinic.name,
    description: site.clinic.description[locale],
    url: absoluteUrl(pathFor('home', locale)),
    address,
    areaServed: ['US', 'CA', 'MX'],
    availableLanguage: ['English', 'Spanish'],
    medicalSpecialty: 'Dentistry',
  };
  if (isReal(site.contact.phone.e164)) s.telephone = site.contact.phone.e164;
  if (site.clinic.geo) s.geo = { '@type': 'GeoCoordinates', latitude: site.clinic.geo.lat, longitude: site.clinic.geo.lng };
  const sameAs = Object.values(site.social).filter(Boolean);
  if (sameAs.length) s.sameAs = sameAs;
  return s;
}

export function websiteSchema(locale: Locale) {
  return { '@context': 'https://schema.org', '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: site.clinic.name, url: absoluteUrl('/'), inLanguage: locale === 'en' ? 'en' : 'es-MX' };
}

export function breadcrumbSchema(items: { label: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((i, n) => ({ '@type': 'ListItem', position: n + 1, name: i.label, item: absoluteUrl(i.href) })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.filter((f) => !f.a.startsWith('[')).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function procedureSchema(name: string, description: string, url: string) {
  return { '@context': 'https://schema.org', '@type': 'MedicalProcedure', name, description, url: absoluteUrl(url), provider: { '@id': absoluteUrl('/#clinic') } };
}
