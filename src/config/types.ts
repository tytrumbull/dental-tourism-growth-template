import type { ImageMetadata } from 'astro';

export type Locale = 'en' | 'es';
export type Localized<T = string> = Record<Locale, T>;

export interface Photo {
  src: ImageMetadata;
  alt: Localized;
}

export interface Dentist {
  id: string;
  name: string;
  photo: ImageMetadata;
  photoAlt: Localized;
  role: Localized;
  bio: Localized;
  /** e.g. 'DDS, Universidad X (2010)'. Leave empty until verified. */
  qualifications: string[];
  /** Cédula profesional / licence number. Leave empty until verified. */
  licence: string;
  languages: string[];
}

export type TreatmentKey =
  | 'dental-implants'
  | 'all-on-4'
  | 'all-on-6'
  | 'porcelain-veneers'
  | 'dental-crowns'
  | 'full-mouth-restoration';

export interface TreatmentSettings {
  enabled: boolean;
  /** Verified starting price in USD, or null to show "To be confirmed". */
  priceFromUSD: number | null;
  /** Illustrative price shown only in demo mode, labelled as an example. */
  demoPriceFromUSD?: number | null;
  priceUnit: Localized;
}

export interface SiteConfig {
  demoMode: boolean;
  allowIndexing: boolean;
  siteUrl: string;
  clinic: {
    name: string;
    legalName: string;
    wordmarkSub: string;
    description: Localized;
    address: {
      street: string;
      city: string;
      region: string;
      postalCode: string;
      countryCode: string;
      countryName: Localized;
    };
    geo: { lat: number; lng: number } | null;
    hours: Localized;
    mapUrl: string;
    founded: number | null;
  };
  contact: {
    phone: { display: string; e164: string };
    whatsapp: { number: string; display: string; prefill: Localized };
    email: string;
  };
  brand: {
    colors: Record<
      'primary' | 'primaryDark' | 'surfaceAlt' | 'background' | 'text' | 'accent' | 'accentSoft' | 'muted' | 'line',
      string
    >;
    fonts: { display: string; body: string };
  };
  photos: Record<'hero' | 'intro' | 'clinic' | 'travel' | 'procedure', Photo>;
  dentists: Dentist[];
  treatments: Record<TreatmentKey, TreatmentSettings>;
  pricesLastVerified: string | null;
  compliance: {
    cofeprisAdPermit: string;
    clinicalReviewer: string;
    privacyOfficerEmail: string;
  };
  ghl: {
    embedBaseUrl: string;
    embedScriptSrc: string;
    forms: { consultation: Localized & { height: number } };
    calendars: { consultation: Localized };
    externalTracking: { src: string; trackingId: string };
    dniSnippet: string;
  };
  analytics: {
    gtmId: string;
    ga4Id: string;
    googleAdsId: string;
    googleAdsConversionLabels: Record<'consultation' | 'booking' | 'call' | 'whatsapp', string>;
    metaPixelId: string;
    searchConsoleVerification: string;
  };
  social: { instagram: string; facebook: string; google: string };
}
