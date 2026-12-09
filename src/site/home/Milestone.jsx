import { ArrowUpRight } from 'lucide-react';
import { useLang } from '@/i18n';
import { press } from '@/data/content';
import { useSettings } from '@/lib/settings';
import { useContent, imgSrc } from '@/lib/content';
import { Button } from '@/components/ui/Button';
import { ArrowForward } from '@/components/ui/ArrowForward';
import { Emblem } from '@/components/ui/Logo';
import AnimatedContent from '@/components/reactbits/AnimatedContent';

/**
 * Home: the first brain catheterization in Sharqia (October 2026). The one place the site names a region, on purpose.
 * Photo: the doctor himself (Website > Images > milestone_doctor, else the built-in cut-out), not the team press photo.
 * Link to the Sharqia health directorate post: Dashboard > Settings > directorate_url.
 */
export function Milestone() {
  const { t, L, to, lang } = useLang();
  const s = useSettings();
  const { media } = useContent();
  const upload = media.milestone_doctor;
  return (
    <section className="on-dark relative overflow-hidden bg-deep py-24 text-white sm:py-32">
      <Emblem variant="tonal" weight={1.2} className="pointer-events-none absolute -top-[20%] -start-[40%] w-[110vw] max-w-none opacity-60 lg:-start-[18%] lg:w-[60vw]" />
      <AnimatedContent stagger={0.12} className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[440px]">
            {upload ? (
              <img src={imgSrc(upload.url)} alt={L(upload.alt) || t('brand.fullName')} loading="lazy" className="aspect-[4/5] w-full rounded-[2.5rem] object-cover object-top" />
            ) : (
              // Built-in cut-out on a Pulse Orange disc; the head rises above the circle.
              <div className="relative aspect-[4/5] w-full">
                <div className="absolute inset-x-0 bottom-0 aspect-square rounded-full bg-amber" />
                {/* Clipped to the disc below its centre line, so the photo's bottom crop follows the circle; the head rises above it. */}
                <div
                  className="absolute inset-0"
                  style={{
                    WebkitMaskImage: 'radial-gradient(50% 40% at 50% 60%, #000 99.5%, transparent 100%), linear-gradient(#000, #000)',
                    maskImage: 'radial-gradient(50% 40% at 50% 60%, #000 99.5%, transparent 100%), linear-gradient(#000, #000)',
                    WebkitMaskSize: '100% 100%, 100% 60%',
                    maskSize: '100% 100%, 100% 60%',
                    WebkitMaskPosition: 'center, top',
                    maskPosition: 'center, top',
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                  }}
                >
                  <img src={imgSrc('images/dr-ayman-milestone.webp')} alt={t('brand.fullName')} width="760" height="1225" loading="lazy" className="absolute inset-x-0 bottom-0 mx-auto h-full w-auto max-w-none" />
                </div>
              </div>
            )}
            <div className="absolute -bottom-5 start-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full bg-white px-5 py-3 text-deep shadow-xl rtl:translate-x-1/2">
              {lang === 'en' ? (
                <span className="text-2xl font-bold leading-none" style={{ fontFamily: 'Outfit, sans-serif' }}>1<span className="align-top text-[0.6em]">st</span></span>
              ) : (
                <span className="font-display text-2xl leading-none">{t('milestone.factFirst')}</span>
              )}
              <span className="h-6 w-px bg-deep/15" />
              <span className="text-sm font-medium">{t('milestone.date')}</span>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <p className="eyebrow mb-5">{t('milestone.eyebrow')}</p>
          <h2 className="font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">{t('milestone.title')}</h2>
          <p className="mt-8 max-w-2xl text-lg leading-loose text-white/80">{t('milestone.body')}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-8">
            <span className="text-sm text-white/60">{t('milestone.pressTitle')}</span>
            {press.map((p, i) => (
              <a key={i} href={p.url} target="_blank" rel="noopener" className="font-display text-2xl text-white/90 underline decoration-amber/60 decoration-2 underline-offset-8 transition-colors hover:text-amber-soft hover:decoration-amber">
                {L(p)}
              </a>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {s.directorate_url && (
              <Button href={s.directorate_url} target="_blank" rel="noopener" variant="amber" size="lg">
                {t('milestone.directorate')} <ArrowUpRight size={18} className="rtl:-scale-x-100" />
              </Button>
            )}
            <Button to={to('/about')} variant="ghostDark" size="lg">
              {t('milestone.cta')} <ArrowForward size={18} />
            </Button>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}
