/**
 * ============================================================================
 *  CLINIC CONFIGURATION — the one file to edit when deploying for a new clinic
 * ============================================================================
 *
 *  Everything clinic-specific lives here: name, contact details, colours,
 *  dentists, treatments and prices, photos, GoHighLevel, analytics and
 *  indexing. Pages and components read from this file; nothing below
 *  should be hard-coded anywhere else.
 *
 *  Values that are per-deployment (tracking IDs, site URL) can also be set as
 *  Netlify environment variables. An environment variable always wins over
 *  the value written here. See .env.example and docs/CUSTOMIZING.md.
 *
 *  Leave a value as '' (empty) or null to switch that feature off. The site
 *  then shows a clearly labelled placeholder instead of inventing anything.
 */

import type { SiteConfig } from './types';

import heroConsultation from '../assets/photos/hero-consultation.jpg';
import introConsultation from '../assets/photos/intro-consultation.jpg';
import clinicRoom from '../assets/photos/clinic-room.jpg';
import dentist1 from '../assets/photos/dentist-1.jpg';
import dentist2 from '../assets/photos/dentist-2.jpg';
import travelBeach from '../assets/photos/travel-beach.jpg';
import procedure from '../assets/photos/procedure.jpg';

const env = import.meta.env;
const pick = (envValue: string | undefined, fallback: string) =>
  envValue && envValue.trim() !== '' ? envValue.trim() : fallback;
const flag = (envValue: string | undefined, fallback: boolean) =>
  envValue === undefined || envValue === '' ? fallback : envValue === 'true';

export const site: SiteConfig = {
  // --------------------------------------------------------------------------
  // Demo mode and search engines
  // --------------------------------------------------------------------------
  /** Shows the "demonstration site" banner and placeholder labels. */
  demoMode: flag(env.PUBLIC_DEMO_MODE, true),
  /** false = noindex on every page, robots.txt disallows everything. */
  allowIndexing: flag(env.PUBLIC_ALLOW_INDEXING, false),
  /** Full public URL, no trailing slash. Used for canonicals, hreflang, sitemap. */
  siteUrl: pick(env.PUBLIC_SITE_URL, (env.SITE || 'https://riviera-dental-studio-demo.netlify.app').replace(/\/$/, '')),

  // --------------------------------------------------------------------------
  // Clinic identity
  // --------------------------------------------------------------------------
  clinic: {
    name: 'Brisa Dental Studio',
    legalName: '[Clinic legal name]',
    wordmarkSub: 'Playa del Carmen',
    description: {
      en: 'Dental care for international patients in Playa del Carmen, Mexico: implants, All-on-4, veneers, crowns and full-mouth restoration with written plans and itemized estimates.',
      es: 'Atención dental para pacientes internacionales en Playa del Carmen, México: implantes, All-on-4, carillas, coronas y rehabilitación oral completa con planes por escrito y presupuestos desglosados.',
    },
    address: {
      street: '[Street address]',
      city: 'Playa del Carmen',
      region: 'Quintana Roo',
      postalCode: '[Postal code]',
      countryCode: 'MX',
      countryName: { en: 'Mexico', es: 'México' },
    },
    /** Optional. Used in structured data. Leave null until confirmed. */
    geo: null,
    hours: {
      en: 'Monday to Friday, 9:00 a.m. to 6:00 p.m. · Saturday, 9:00 a.m. to 2:00 p.m.',
      es: 'Lunes a viernes, de 9:00 a 18:00 · Sábado, de 9:00 a 14:00',
    },
    /** Google Maps share link, optional. */
    mapUrl: '',
    founded: null,
  },

  // --------------------------------------------------------------------------
  // Contact. For HighLevel DNI, `phone.display` must be the pool's
  // "swapping number" exactly as HighLevel shows it (see docs/GOHIGHLEVEL.md).
  // --------------------------------------------------------------------------
  contact: {
    phone: {
      display: pick(env.PUBLIC_PHONE_DISPLAY, ''),
      e164: pick(env.PUBLIC_PHONE_E164, ''),
    },
    whatsapp: {
      /** Digits only, with country code, e.g. 5219841234567 */
      number: pick(env.PUBLIC_WHATSAPP_NUMBER, ''),
      /** How the WhatsApp number is shown in contact details, e.g. +52 322 123 4567 */
      display: pick(env.PUBLIC_WHATSAPP_DISPLAY, ''),
      prefill: {
        en: 'Hello, I would like information about dental treatment at Brisa Dental Studio.',
        es: 'Hola, me gustaría recibir información sobre un tratamiento dental en Brisa Dental Studio.',
      },
    },
    email: '',
  },

  // --------------------------------------------------------------------------
  // Brand. Colours become CSS variables; fonts are self-hosted via Fontsource.
  // --------------------------------------------------------------------------
  brand: {
    colors: {
      primary: '#175C53', // deep teal
      primaryDark: '#0E3F39',
      surfaceAlt: '#E7EFEC', // pale sage
      background: '#FAF9F6', // warm white
      text: '#20312E', // charcoal
      accent: '#D8CBB8', // muted sand
      accentSoft: '#EFE8DD',
      muted: '#4A5955',
      line: '#C9D4D0',
    },
    fonts: {
      display: "'Newsreader Variable', Georgia, serif",
      body: "'Instrument Sans Variable', system-ui, sans-serif",
    },
  },

  // --------------------------------------------------------------------------
  // Photography. Swap the files in src/assets/photos (same names) or change
  // the imports above. Alt text lives here so it travels with the photo.
  // --------------------------------------------------------------------------
  photos: {
    hero: {
      src: heroConsultation,
      alt: {
        en: 'Dentist explaining a treatment plan to a patient in a bright treatment room',
        es: 'Dentista explicando un plan de tratamiento a una paciente en un consultorio luminoso',
      },
    },
    intro: {
      src: introConsultation,
      alt: {
        en: 'Dentist chatting with a smiling patient before an appointment',
        es: 'Dentista conversando con una paciente sonriente antes de su cita',
      },
    },
    clinic: {
      src: clinicRoom,
      alt: {
        en: 'Bright treatment room with fresh flowers and natural light',
        es: 'Consultorio luminoso con flores y luz natural',
      },
    },
    travel: {
      src: travelBeach,
      alt: {
        en: 'White sand beach with a palm tree and turquoise sea',
        es: 'Playa de arena blanca con palmera y mar turquesa',
      },
    },
    procedure: {
      src: procedure,
      alt: {
        en: 'Dentist performing a procedure under clinical lighting',
        es: 'Dentista realizando un procedimiento bajo iluminación clínica',
      },
    },
  },

  // --------------------------------------------------------------------------
  // Dentists. Never publish qualifications or licence numbers that the
  // clinic has not supplied and verified.
  // --------------------------------------------------------------------------
  dentists: [
    {
      id: 'dentist-1',
      name: 'Dr. [Name]',
      photo: dentist1,
      photoAlt: { en: 'Portrait of a smiling dentist in a treatment room', es: 'Retrato de un dentista sonriente en su consultorio' },
      role: { en: 'Prosthodontics and implant dentistry', es: 'Prostodoncia e implantología' },
      bio: {
        en: '[Short professional biography supplied by the clinic: training, areas of focus and languages spoken.]',
        es: '[Breve biografía profesional proporcionada por la clínica: formación, áreas de enfoque e idiomas.]',
      },
      qualifications: [],
      licence: '',
      languages: ['English', 'Español'],
    },
    {
      id: 'dentist-2',
      name: 'Dr. [Name]',
      photo: dentist2,
      photoAlt: { en: 'Portrait of a smiling dentist with arms crossed', es: 'Retrato de un dentista sonriente con los brazos cruzados' },
      role: { en: 'Cosmetic and restorative dentistry', es: 'Odontología estética y restaurativa' },
      bio: {
        en: '[Short professional biography supplied by the clinic: training, areas of focus and languages spoken.]',
        es: '[Breve biografía profesional proporcionada por la clínica: formación, áreas de enfoque e idiomas.]',
      },
      qualifications: [],
      licence: '',
      languages: ['English', 'Español'],
    },
  ],

  // --------------------------------------------------------------------------
  // Treatments and prices. `priceFromUSD: null` shows "To be confirmed".
  // `demoPriceFromUSD` is shown ONLY while demoMode is on, labelled as an
  // illustrative example. It is never shown on a live clinic site.
  // Only enter prices the clinic has confirmed in writing.
  // --------------------------------------------------------------------------
  treatments: {
    'dental-implants': { enabled: true, priceFromUSD: null, demoPriceFromUSD: 1600, priceUnit: { en: 'single implant with crown', es: 'implante unitario con corona' } },
    'all-on-4': { enabled: true, priceFromUSD: null, demoPriceFromUSD: 9500, priceUnit: { en: 'per arch', es: 'por arcada' } },
    'all-on-6': { enabled: true, priceFromUSD: null, demoPriceFromUSD: 11500, priceUnit: { en: 'per arch', es: 'por arcada' } },
    'porcelain-veneers': { enabled: true, priceFromUSD: null, demoPriceFromUSD: 450, priceUnit: { en: 'per tooth', es: 'por diente' } },
    'dental-crowns': { enabled: true, priceFromUSD: null, demoPriceFromUSD: 450, priceUnit: { en: 'per tooth', es: 'por diente' } },
    'full-mouth-restoration': { enabled: true, priceFromUSD: null, demoPriceFromUSD: null, priceUnit: { en: 'custom plan', es: 'plan a la medida' } },
  },
  pricesLastVerified: null,

  // --------------------------------------------------------------------------
  // Compliance placeholders (Mexico). Shown in the footer.
  // --------------------------------------------------------------------------
  compliance: {
    cofeprisAdPermit: '',
    clinicalReviewer: '',
    privacyOfficerEmail: '',
  },

  // --------------------------------------------------------------------------
  // GoHighLevel. See docs/GOHIGHLEVEL.md for where to find each value.
  // --------------------------------------------------------------------------
  ghl: {
    /** Base URL for embeds. Change only if the agency uses a white-label domain. */
    embedBaseUrl: pick(env.PUBLIC_GHL_EMBED_BASE, 'https://api.leadconnectorhq.com'),
    /** The loader script that resizes embedded forms and calendars. */
    embedScriptSrc: pick(env.PUBLIC_GHL_EMBED_SCRIPT, 'https://link.msgsndr.com/js/form_embed.js'),
    forms: {
      consultation: {
        en: pick(env.PUBLIC_GHL_FORM_CONSULT_EN, ''),
        es: pick(env.PUBLIC_GHL_FORM_CONSULT_ES, ''),
        height: 980,
      },
    },
    calendars: {
      consultation: {
        en: pick(env.PUBLIC_GHL_CALENDAR_EN, ''),
        es: pick(env.PUBLIC_GHL_CALENDAR_ES, ''),
      },
    },
    /** Settings → External Tracking. Paste the src URL and the tk_ id. */
    externalTracking: {
      src: pick(env.PUBLIC_GHL_TRACKING_SRC, ''),
      trackingId: pick(env.PUBLIC_GHL_TRACKING_ID, ''),
    },
    /** Settings → Phone Numbers → Number Pools → Number Pool Info. Paste the whole <script> snippet. */
    dniSnippet: pick(env.PUBLIC_GHL_DNI_SNIPPET, ''),
  },

  // --------------------------------------------------------------------------
  // Analytics and ads. Nothing loads until an ID is entered.
  // --------------------------------------------------------------------------
  analytics: {
    gtmId: pick(env.PUBLIC_GTM_ID, ''),
    ga4Id: pick(env.PUBLIC_GA4_ID, ''),
    googleAdsId: pick(env.PUBLIC_GOOGLE_ADS_ID, ''),
    googleAdsConversionLabels: {
      consultation: pick(env.PUBLIC_GADS_LABEL_CONSULT, ''),
      booking: pick(env.PUBLIC_GADS_LABEL_BOOKING, ''),
      call: pick(env.PUBLIC_GADS_LABEL_CALL, ''),
      whatsapp: pick(env.PUBLIC_GADS_LABEL_WHATSAPP, ''),
    },
    metaPixelId: pick(env.PUBLIC_META_PIXEL_ID, ''),
    searchConsoleVerification: pick(env.PUBLIC_GSC_VERIFICATION, ''),
  },

  social: {
    instagram: '',
    facebook: '',
    google: '',
  },
};

export default site;
