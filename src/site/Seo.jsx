import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang, switchLangPath, langFromPath } from '@/i18n';
import { seoPages, seoProcedures, seoArticles } from '@/data/seo';

const BRAND = { ar: 'د. أيمن السودانى', en: 'Dr. Ayman El-Sudany' };

function setMeta(name, content, attr = 'name') {
  let el = document.head.querySelector(`meta[${attr}="${name}"]`);
  if (!content) return el?.remove();
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel, href, hreflang) {
  const sel = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(sel);
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    if (hreflang) el.hreflang = hreflang;
    document.head.appendChild(el);
  }
  el.href = href;
}

/** The SEO table entry for a page: `page` is a key of seoPages, or 'procedure' / 'article' with a slug. */
export function seoEntry(page, slug) {
  if (page === 'procedure') return seoProcedures[slug];
  if (page === 'article') return seoArticles[slug];
  return seoPages[page];
}

/**
 * Per-page title, description, keywords, canonical + hreflang links, Open Graph and optional JSON-LD.
 * Titles and descriptions come from src/data/seo.js; `title` / `description` props are the fallback
 * for pages the table does not list (for example a procedure added from the dashboard).
 */
export function Seo({ page = 'home', slug, title, description, jsonLd }) {
  const { lang } = useLang();
  const { pathname } = useLocation();
  useEffect(() => {
    const entry = seoEntry(page, slug);
    const home = seoPages.home;
    const t = entry?.title[lang] || title;
    const d = entry?.description[lang] || description || home.description[lang];
    const fullTitle = page === 'home' && !title ? `${BRAND[lang]} | ${home.title[lang]}` : `${t || home.title[lang]} | ${BRAND[lang]}`;
    document.title = fullTitle;
    setMeta('description', d);
    setMeta('keywords', entry?.keywords[lang].join(lang === 'en' ? ', ' : '، '));

    // Canonical and language alternates (Arabic at "/", English under "/en").
    const base = `${window.location.origin}${import.meta.env.BASE_URL.replace(/\/$/, '')}`;
    const clean = pathname.replace(/\/+$/, '') || '/';
    const arPath = langFromPath(clean) === 'en' ? switchLangPath(clean) : clean;
    const enPath = switchLangPath(arPath);
    const url = (p) => `${base}${p === '/' ? '/' : p}`;
    setLink('canonical', url(clean));
    setLink('alternate', url(arPath), 'ar');
    setLink('alternate', url(enPath), 'en');
    setLink('alternate', url(arPath), 'x-default');

    setMeta('og:title', fullTitle, 'property');
    setMeta('og:description', d, 'property');
    setMeta('og:url', url(clean), 'property');
    setMeta('og:type', page === 'article' ? 'article' : 'website', 'property');
    setMeta('og:locale', lang === 'en' ? 'en_US' : 'ar_EG', 'property');
    setMeta('og:site_name', BRAND[lang], 'property');
    setMeta('twitter:card', 'summary_large_image');

    let script;
    if (jsonLd) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.page = '1';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
    return () => script?.remove();
  }, [page, slug, title, description, jsonLd, lang, pathname]);
  return null;
}
