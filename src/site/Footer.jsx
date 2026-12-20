import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock } from 'lucide-react';
import { useLang } from '@/i18n';
import { useSettings, whatsappHref, telHref } from '@/lib/settings';
import { track } from '@/lib/api';
import { useContent } from '@/lib/content';
import { doctorTitles } from '@/data/content';
import { LogoFull, Emblem } from '@/components/ui/Logo';
import { SocialIcon, SOCIAL_NAMES, filledSocials } from '@/components/ui/SocialIcons';

export function Footer() {
  const { t, L, to, lang } = useLang();
  const s = useSettings();
  const { procedures, branches } = useContent();
  const places = branches.length
    ? branches
    : [{ id: 0, name: { ar: '', en: '' }, address: { ar: s.address_ar, en: s.address_en }, hours: { ar: s.hours_ar, en: s.hours_en }, map_url: s.map_url, phone: '' }];
  const year = new Date().getFullYear();
  return (
    <footer className="bg-deep-glow on-dark relative overflow-hidden text-linen print:hidden">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <LogoFull light className="h-32 w-auto" />
            <ul className="mt-6 max-w-sm space-y-1.5 text-sm leading-relaxed text-linen/70">
              {doctorTitles.map((ti) => (
                <li key={ti.ar}>{L(ti)}</li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow mb-5">{t('nav.procedures')}</p>
            <ul className="space-y-0.5">
              {procedures.slice(0, 7).map((p) => (
                <li key={p.slug}>
                  <Link to={to(`/procedures/${p.slug}`)} className="inline-flex min-h-11 items-center text-linen/75 transition-colors hover:text-amber-soft">
                    {L(p.title)}
                  </Link>
                </li>
              ))}
              {procedures.length > 7 && (
                <li>
                  <Link to={to('/procedures')} className="inline-flex min-h-11 items-center text-amber-soft hover:underline">
                    {t('procedures.all')}
                  </Link>
                </li>
              )}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="eyebrow mb-5">{t('nav.menu')}</p>
            <ul className="space-y-0.5">
              {[['/about', 'nav.about'], ['/before-your-visit', 'nav.visit'], ['/articles', 'nav.articles'], ['/for-doctors', 'nav.doctors'], ['/faq', 'nav.faq'], ['/contact', 'nav.contact'], ['/book', 'nav.book']].map(([h, k]) => (
                <li key={h}>
                  <Link to={to(h)} className="inline-flex min-h-11 items-center text-linen/75 transition-colors hover:text-amber-soft">
                    {t(k)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4 md:col-span-3">
            <p className="eyebrow mb-5">{t('book.address')}</p>
            {places.map((b) => (
              <div key={b.id} className="space-y-2">
                {L(b.name) && <p className="font-medium text-linen">{L(b.name)}</p>}
                <a href={b.map_url || '#'} onClick={() => track('map')} target="_blank" rel="noopener" className="flex min-h-11 gap-3 py-2 text-linen/75 hover:text-linen">
                  <MapPin size={18} className="mt-1 shrink-0 text-amber-soft" /> {L(b.address)}
                </a>
                {L(b.hours) && (
                  <p className="flex gap-3 text-linen/70">
                    <Clock size={18} className="mt-1 shrink-0 text-amber-soft" /> {L(b.hours)}
                  </p>
                )}
              </div>
            ))}
            {telHref(s) && (
              <a href={telHref(s)} onClick={() => track('call')} className="flex gap-3 text-linen/70 hover:text-linen" dir="ltr">
                <Phone size={18} className="mt-1 shrink-0 text-amber-soft" /> {s.phone}
              </a>
            )}
            {s.phone2 && (
              <a href={`tel:${s.phone2.replace(/\s/g, '')}`} onClick={() => track('call')} className="flex gap-3 text-linen/70 hover:text-linen" dir="ltr">
                <Phone size={18} className="mt-1 shrink-0 text-amber-soft" /> {s.phone2}
              </a>
            )}
            {s.cath_phone && (
              <a href={`tel:${s.cath_phone.replace(/\s/g, '')}`} onClick={() => track('call')} className="flex gap-3 text-linen/70 hover:text-linen">
                <Phone size={18} className="mt-1 shrink-0 text-amber-soft" />
                <span>
                  <span className="block text-sm text-linen/55">{t('contact.cathHint')}</span>
                  <span dir="ltr">{s.cath_phone}</span>
                </span>
              </a>
            )}
            <a href={whatsappHref(s, lang)} onClick={() => track('whatsapp')} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center text-amber-soft underline-offset-4 hover:underline">
              {t('cta.whatsapp')}
            </a>
            {filledSocials(s).length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {filledSocials(s).map((k) => (
                  <a key={k} href={s[k]} target="_blank" rel="noopener" aria-label={SOCIAL_NAMES[k]} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-linen/80 transition-colors hover:border-amber hover:bg-amber hover:text-white">
                    <SocialIcon name={k} size={17} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="pointer-events-none relative mt-16 h-[18vw] max-h-64 select-none overflow-hidden" aria-hidden>
          <Emblem variant="tonal" className="absolute start-1/2 top-0 h-full w-auto -translate-x-1/2 rtl:translate-x-1/2" />
        </div>
        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-linen/65 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <p>
              © {year} {t('brand.fullName')}. {t('footer.rights')}.
            </p>
            <Link to={to('/privacy')} className="inline-flex min-h-11 items-center hover:text-amber-soft">
              {t('footer.privacy')}
            </Link>
            <Link to={to('/terms')} className="inline-flex min-h-11 items-center hover:text-amber-soft">
              {t('footer.terms')}
            </Link>
          </div>
          <p className="max-w-xl">{t('footer.disclaimer')}</p>
          <p>
            {t('footer.built')}{' '}
            <a href="https://mazcodex.com" target="_blank" rel="noopener" className="text-linen/70 hover:text-amber-soft">
              MAZCODEX
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
