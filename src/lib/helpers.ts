import site from '../config/site.config';
import type { Locale } from '../config/types';

/** True when a config value is filled in (not empty, not a [placeholder]). */
export const isReal = (v: string | null | undefined): v is string => !!v && v.trim() !== '' && !v.trim().startsWith('[');

export const absoluteUrl = (path: string) => `${site.siteUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;

export const telHref = () => (isReal(site.contact.phone.e164) ? `tel:${site.contact.phone.e164.replace(/[^+\d]/g, '')}` : '');

export const whatsappHref = (locale: Locale) => {
  const n = site.contact.whatsapp.number.replace(/\D/g, '');
  if (!n) return '';
  return `https://wa.me/${n}?text=${encodeURIComponent(site.contact.whatsapp.prefill[locale])}`;
};

export const formatUSD = (n: number, locale: Locale) =>
  new Intl.NumberFormat(locale === 'en' ? 'en-US' : 'es-MX', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

export const formatDate = (d: Date, locale: Locale) =>
  new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'es-MX', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(d);

/** Verified price, or (demo mode only) an illustrative example price. */
export const displayPrice = (t: { priceFromUSD: number | null; demoPriceFromUSD?: number | null }) =>
  t.priceFromUSD != null
    ? { value: t.priceFromUSD, example: false }
    : site.demoMode && t.demoPriceFromUSD != null
      ? { value: t.demoPriceFromUSD, example: true }
      : null;
