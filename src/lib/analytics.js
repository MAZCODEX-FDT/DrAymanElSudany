// Visitor analytics. Google Analytics 4 and Meta Pixel load only when their IDs are set in dashboard Settings.
// No patient details are ever sent: only the page, the procedure slug and the kind of action.

const ATTR = 'aes-attr';

// UTM conventions (docs/UTM.md): lowercase, words joined by hyphens, e.g.
// ?utm_source=facebook&utm_medium=paid-social&utm_campaign=2026-12_awareness_stroke-signs&utm_content=reel-01
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const clean = (v) => v.trim().toLowerCase().replace(/\s+/g, '-').slice(0, 80);

/** Remember how this visit started (first page, referrer, utm tags, ad click ids) so a booking can say what brought it. */
export function captureAttribution() {
  try {
    if (sessionStorage.getItem(ATTR)) return;
    const q = new URLSearchParams(window.location.search);
    const ref = document.referrer && !document.referrer.startsWith(window.location.origin) ? new URL(document.referrer).hostname : '';
    const a = { landing: window.location.pathname, referrer: ref };
    for (const k of UTM) if (q.get(k)) a[k] = clean(q.get(k));
    // Ads tagged only by the platform still get a source: Meta adds fbclid, Google Ads adds gclid.
    if (!a.utm_source && q.get('fbclid')) Object.assign(a, { utm_source: 'facebook', utm_medium: 'paid-social' });
    if (!a.utm_source && q.get('gclid')) Object.assign(a, { utm_source: 'google', utm_medium: 'cpc' });
    sessionStorage.setItem(ATTR, JSON.stringify(a));
  } catch {
    /* optional */
  }
}
export function attribution() {
  try {
    return JSON.parse(sessionStorage.getItem(ATTR) || '{}');
  } catch {
    return {};
  }
}

/** One id per Pixel event, sent to both the browser Pixel and the server (Conversions API) so Meta counts it once. */
export function newEventId(prefix = 'ev') {
  const rnd = window.crypto?.randomUUID ? window.crypto.randomUUID().replace(/-/g, '') : Math.random().toString(36).slice(2) + Date.now().toString(36);
  return `${prefix}_${rnd}`.slice(0, 64);
}

const procedureOf = (path) => (path.match(/\/procedures\/([a-z0-9-]+)/) || [])[1];
const articleOf = (path) => (path.match(/\/articles\/([a-z0-9-]+)/) || [])[1];

let loaded = false;
export function initAnalytics({ ga_id, meta_pixel_id } = {}) {
  if (loaded || typeof window === 'undefined') return;
  const ga = /^G-[A-Z0-9]{4,}$/.test(ga_id || '') ? ga_id : '';
  const px = /^\d{6,20}$/.test(meta_pixel_id || '') ? meta_pixel_id : '';
  if (!ga && !px) return;
  loaded = true;
  if (ga) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${ga}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments); // eslint-disable-line prefer-rest-params
    };
    window.gtag('js', new Date());
    window.gtag('config', ga, { send_page_view: false });
  }
  if (px) {
    /* Meta's standard loader, inlined */
    const f = window;
    if (!f.fbq) {
      const n = (f.fbq = function fbq() {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); // eslint-disable-line prefer-rest-params
      });
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      const s = document.createElement('script');
      s.async = true;
      s.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(s);
    }
    f.fbq('init', px);
  }
  pageView(window.location.pathname);
}

export function pageView(path) {
  try {
    window.gtag?.('event', 'page_view', { page_path: path, page_location: window.location.href, procedure: procedureOf(path), article: articleOf(path) });
    window.fbq?.('track', 'PageView');
    const p = procedureOf(path);
    if (p) window.fbq?.('track', 'ViewContent', { content_category: 'procedure', content_ids: [p] });
  } catch {
    /* optional */
  }
}

/** WhatsApp, call and map taps. `eventId` matches the server-side Contact event. */
export function trackAction(type, path = window.location.pathname, eventId) {
  try {
    window.gtag?.('event', `click_${type}`, { page_path: path, procedure: procedureOf(path), landing: attribution().landing });
    if (type === 'whatsapp' || type === 'call') window.fbq?.('track', 'Contact', { content_category: type }, eventId ? { eventID: eventId } : undefined);
  } catch {
    /* optional */
  }
}

/** A booking or referral form was sent. `eventId` matches the server-side Lead event. */
export function trackLead(kind, eventId) {
  try {
    const a = attribution();
    window.gtag?.('event', 'generate_lead', { form: kind, landing: a.landing, procedure: procedureOf(a.landing || ''), source: a.utm_source || a.referrer || 'direct' });
    window.fbq?.('track', 'Lead', { content_category: kind }, eventId ? { eventID: eventId } : undefined);
  } catch {
    /* optional */
  }
}
