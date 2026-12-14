import type { Locale, TreatmentKey } from '../config/types';

/**
 * Every page on the site, with its localized URL in each language.
 * The language switcher uses this table to send visitors to the
 * equivalent page, and hreflang/sitemap use it to pair translations.
 * Paths have no leading or trailing slash ('' = home).
 */
export type PageKey =
  | 'home'
  | 'about'
  | 'dentists'
  | 'treatments'
  | TreatmentKey
  | 'costs'
  | 'dental-tourism'
  | 'plan-trip'
  | 'faq'
  | 'blog'
  | 'contact'
  | 'privacy'
  | 'thank-you'
  | 'booking-confirmed';

export const routes: Record<PageKey, Record<Locale, string>> = {
  home: { en: '', es: '' },
  about: { en: 'about', es: 'nosotros' },
  dentists: { en: 'dentists', es: 'dentistas' },
  treatments: { en: 'treatments', es: 'tratamientos' },
  'dental-implants': { en: 'treatments/dental-implants', es: 'tratamientos/implantes-dentales' },
  'all-on-4': { en: 'treatments/all-on-4', es: 'tratamientos/all-on-4' },
  'all-on-6': { en: 'treatments/all-on-6', es: 'tratamientos/all-on-6' },
  'porcelain-veneers': { en: 'treatments/porcelain-veneers', es: 'tratamientos/carillas-de-porcelana' },
  'dental-crowns': { en: 'treatments/dental-crowns', es: 'tratamientos/coronas-dentales' },
  'full-mouth-restoration': { en: 'treatments/full-mouth-restoration', es: 'tratamientos/rehabilitacion-oral-completa' },
  costs: { en: 'costs', es: 'costos' },
  'dental-tourism': { en: 'dental-tourism-mexico', es: 'turismo-dental-mexico' },
  'plan-trip': { en: 'plan-your-trip', es: 'planea-tu-viaje' },
  faq: { en: 'faq', es: 'preguntas-frecuentes' },
  blog: { en: 'blog', es: 'blog' },
  contact: { en: 'contact', es: 'contacto' },
  privacy: { en: 'privacy-notice', es: 'aviso-de-privacidad' },
  'thank-you': { en: 'thank-you', es: 'gracias' },
  'booking-confirmed': { en: 'booking-confirmed', es: 'cita-confirmada' },
};

/** Pages that must never be indexed or listed in the sitemap. */
export const utilityPages: PageKey[] = ['thank-you', 'booking-confirmed'];

export const treatmentKeys: TreatmentKey[] = [
  'dental-implants',
  'all-on-4',
  'all-on-6',
  'porcelain-veneers',
  'dental-crowns',
  'full-mouth-restoration',
];

/** English is served at the root; Spanish under /es/. */
export function pathFor(key: PageKey, locale: Locale): string {
  const p = routes[key][locale];
  const prefix = locale === 'en' ? '' : `/${locale}`;
  return `${prefix}/${p}${p ? '/' : ''}`.replace(/\/+/g, '/');
}

export function blogPostPath(slug: string, locale: Locale): string {
  return `${pathFor('blog', locale)}${slug}/`;
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'es' : 'en';
}
