import { createContext, useContext, useEffect, useState } from 'react';
import { getSettings } from './api';
import { withBase } from './cn';
import { CLINIC } from '@/data/clinic';

// The clinic's own Meta Pixel, used while dashboard Settings has none.
const PIXEL = '2226963574841391';

const SettingsContext = createContext({});
export const useSettings = () => useContext(SettingsContext);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(CLINIC);
  useEffect(() => {
    // Empty dashboard fields fall back to the clinic's real details.
    getSettings()
      .then((s) => {
        const filled = Object.fromEntries(Object.entries(s || {}).filter(([, v]) => v !== '' && v != null));
        setSettings({ ...CLINIC, meta_pixel_id: PIXEL, ...filled });
      })
      .catch(() => {});
  }, []);
  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>;
}

/** WhatsApp deep link with a prefilled message. Falls back to the booking page until the number is set. */
export function whatsappHref(settings, lang, text) {
  const num = (settings.whatsapp || '').replace(/\D/g, '');
  if (!num) return withBase(lang === 'en' ? '/en/book' : '/book');
  const msg = text || (lang === 'en' ? 'Hello, I would like to book a visit with Dr. Ayman El-Sudany.' : 'السلام عليكم، عايز أحجز ميعاد مع د. أيمن السودانى.');
  const intl = num.startsWith('0') ? `20${num.slice(1)}` : num;
  return `https://wa.me/${intl}?text=${encodeURIComponent(msg)}`;
}
/**
 * Opens WhatsApp with a ready message. Called straight from a form submit (a user tap), so the
 * new tab is not blocked; if a browser still blocks it, the current tab goes to WhatsApp instead.
 */
export function openWhatsApp(href) {
  const w = window.open(href, '_blank');
  if (w) {
    try {
      w.opener = null;
    } catch {
      /* cross-origin */
    }
  } else window.location.href = href;
}

export const telHref = (settings) => (settings.phone ? `tel:${settings.phone.replace(/\s/g, '')}` : null);
