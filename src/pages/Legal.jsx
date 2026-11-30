import { Link } from 'react-router-dom';
import { useLang } from '@/i18n';
import { useSettings } from '@/lib/settings';
import { Seo } from '@/site/Seo';
import { PageHero } from '@/site/PageHero';
import { privacy, terms, legalUpdated } from '@/data/legal';

const DOCS = { privacy, terms };

/** Privacy policy (/privacy) and terms of use (/terms). Text lives in src/data/legal.js. */
export default function Legal({ kind }) {
  const { L, lang, to } = useLang();
  const s = useSettings();
  const en = lang === 'en';
  const doc = DOCS[kind];
  const other = kind === 'privacy' ? ['/terms', terms.title] : ['/privacy', privacy.title];
  const fill = (text) =>
    L(text)
      .replace(/\{email\}/g, s.email || 'info@DrAymanElsudany.com')
      .replace(/\{phone\}/g, s.whatsapp || s.phone || '+20 100 753 3973');
  const date = new Date(`${legalUpdated}T12:00:00Z`).toLocaleDateString(en ? 'en-GB' : 'ar-EG', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <>
      <Seo page={kind} />
      <PageHero eyebrow={en ? 'Legal' : 'معلومات قانونية'} title={L(doc.title)} sub={L(doc.intro)} />
      <section className="bg-linen py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <nav aria-label={en ? 'Sections' : 'الأقسام'} className="mb-12 rounded-2xl bg-white/70 p-6">
            <ol className="grid gap-1 sm:grid-cols-2">
              {doc.sections.map((sec, i) => (
                <li key={i}>
                  <a href={`#s${i + 1}`} className="inline-flex min-h-11 items-center gap-2 text-deep/80 hover:text-deep hover:underline">
                    <span className="font-display text-amber">{i + 1}.</span> {L(sec.h)}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="space-y-12">
            {doc.sections.map((sec, i) => (
              <article key={i} id={`s${i + 1}`} className="scroll-mt-32">
                <h2 className="font-display text-2xl text-deep sm:text-3xl">
                  <span className="text-amber">{i + 1}. </span>
                  {L(sec.h)}
                </h2>
                {sec.list && (
                  <ul className="mt-5 list-disc space-y-3 ps-6 leading-loose text-ink/80 marker:text-amber">
                    {sec.list.map((item, j) => (
                      <li key={j}>{fill(item)}</li>
                    ))}
                  </ul>
                )}
                {sec.p?.map((para, j) => (
                  <p key={j} className="mt-5 leading-loose text-ink/80">
                    {fill(para)}
                  </p>
                ))}
              </article>
            ))}
          </div>
          <div className="mt-16 flex flex-col gap-3 border-t border-deep/10 pt-8 text-sm text-ink/65 sm:flex-row sm:items-center sm:justify-between">
            <p>
              {en ? 'Last updated: ' : 'آخر تحديث: '}
              <time dateTime={legalUpdated}>{date}</time>
            </p>
            <Link to={to(other[0])} className="inline-flex min-h-11 items-center font-medium text-deep underline underline-offset-4">
              {L(other[1])}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
