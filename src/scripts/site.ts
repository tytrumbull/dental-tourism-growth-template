/**
 * Client-side behaviour, kept deliberately small:
 *  1. Mobile menu toggle.
 *  2. Attribution capture: UTM parameters, Google/Meta/Microsoft click IDs,
 *     referrer and landing page. Stored in localStorage (first and last touch).
 *     No names, emails, phone numbers or clinical details are ever stored.
 *  3. Passes attribution into embedded GoHighLevel forms and calendars as URL
 *     parameters, so hidden fields / attribution in HighLevel can pick them up.
 *  4. Conversion events (phone, WhatsApp, consultation, booking) pushed to the
 *     dataLayer for GTM, plus optional direct Google Ads conversions.
 */

type Cfg = {
  adsId: string;
  labels: Record<'consultation' | 'booking' | 'call' | 'whatsapp', string>;
  metaPixel: boolean;
};

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const cfgEl = document.getElementById('site-config');
const cfg: Cfg = cfgEl ? JSON.parse(cfgEl.textContent || '{}') : { adsId: '', labels: {}, metaPixel: false };
window.dataLayer = window.dataLayer || [];

// ---------------------------------------------------------------- 1. Menu
const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.getElementById('mobile-nav');
if (menuBtn && menu) {
  menuBtn.addEventListener('click', () => {
    const open = menu.dataset.open !== 'true';
    menu.dataset.open = String(open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? menuBtn.dataset.labelClose || '' : menuBtn.dataset.labelOpen || '');
  });
  menu.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) {
      menu.dataset.open = 'false';
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

// ---------------------------------------------------------------- 2. Attribution
const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid'];
const STORE = 'site_attribution_v1';
type Touch = Record<string, string>;
type Attribution = { first?: Touch; last?: Touch };

function readStore(): Attribution {
  try {
    return JSON.parse(localStorage.getItem(STORE) || '{}');
  } catch {
    return {};
  }
}
function writeStore(a: Attribution) {
  try {
    localStorage.setItem(STORE, JSON.stringify(a));
  } catch {
    /* storage unavailable: attribution still passes from the current URL */
  }
}

const params = new URLSearchParams(location.search);
const current: Touch = {};
KEYS.forEach((k) => {
  const v = params.get(k);
  if (v) current[k] = v.slice(0, 200);
});
const externalRef = document.referrer && !document.referrer.startsWith(location.origin) ? document.referrer : '';
const attribution = readStore();
const isNewTouch = Object.keys(current).length > 0 || (!!externalRef && !attribution.first);
if (isNewTouch) {
  const touch: Touch = {
    ...current,
    referrer: externalRef.split('?')[0].slice(0, 300),
    landing_page: location.pathname,
    ts: new Date().toISOString(),
  };
  if (!attribution.first) attribution.first = touch;
  attribution.last = touch;
  writeStore(attribution);
}

// ---------------------------------------------------------------- 3. GHL embeds
const last = attribution.last || {};
document.querySelectorAll<HTMLIFrameElement>('iframe[data-ghl-src]').forEach((frame) => {
  const url = new URL(frame.dataset.ghlSrc as string);
  KEYS.forEach((k) => {
    const v = current[k] || last[k];
    if (v) url.searchParams.set(k, v);
  });
  if (last.referrer) url.searchParams.set('referrer', last.referrer);
  url.searchParams.set('landing_page', last.landing_page || location.pathname);
  url.searchParams.set('page_url', location.origin + location.pathname);
  frame.src = url.toString();
});

// ---------------------------------------------------------------- 4. Conversions
function track(event: 'phone_click' | 'whatsapp_click' | 'consultation_request' | 'booking_confirmed' | 'cta_click', labelKey?: keyof Cfg['labels']) {
  window.dataLayer.push({ event, page_path: location.pathname, page_language: document.documentElement.lang });
  if (labelKey && cfg.adsId && cfg.labels[labelKey] && typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', { send_to: `${cfg.adsId}/${cfg.labels[labelKey]}` });
  }
  if (cfg.metaPixel && typeof window.fbq === 'function' && (event === 'consultation_request' || event === 'booking_confirmed')) {
    window.fbq('track', event === 'booking_confirmed' ? 'Schedule' : 'Lead');
  }
}

document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest('a');
  if (!a) return;
  const href = a.getAttribute('href') || '';
  if (href.startsWith('tel:')) track('phone_click', 'call');
  else if (a.hasAttribute('data-whatsapp')) track('whatsapp_click', 'whatsapp');
  else if (a.hasAttribute('data-cta')) track('cta_click');
});

// Thank-you pages declare their conversion. Fired once per browser session.
const conv = document.body.dataset.conversion as 'consultation' | 'booking' | undefined;
if (conv) {
  const key = `site_conv_${conv}`;
  try {
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, '1');
      track(conv === 'booking' ? 'booking_confirmed' : 'consultation_request', conv);
    }
  } catch {
    track(conv === 'booking' ? 'booking_confirmed' : 'consultation_request', conv);
  }
}

export {};

// ---------------------------------------------------------------- 5. Motion
// Header lifts once the page scrolls.
const hdr = document.querySelector<HTMLElement>('.hdr');
const onScroll = () => hdr?.classList.toggle('is-scrolled', window.scrollY > 12);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Content fades up as it enters the viewport (skipped for reduced-motion users).
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const groups = ['.trust > div', '.tr-grid > .tr', '.steps > .step', '.faq > details', '.posts > .post-card', '.docs > .doc', '.grid2 > div', '.grid3 > div'];
  const singles = ['.sec .sec-head', '.sec .two > *', '.sec .faq-wrap > div:first-child', '.ctable-wrap', '.band', '.phead .wrap > *', '.sec .prose > *', '.aside', '.form-wrap > *', '.doc-lg'];
  const targets = new Set<HTMLElement>();
  groups.forEach((sel) => document.querySelectorAll<HTMLElement>(sel).forEach((el, i) => { el.style.setProperty('--i', String(i % 6)); targets.add(el); }));
  singles.forEach((sel) => document.querySelectorAll<HTMLElement>(sel).forEach((el) => targets.add(el)));
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  targets.forEach((el) => {
    if (el.closest('.hero')) return;
    el.classList.add('reveal');
    io.observe(el);
  });
}
