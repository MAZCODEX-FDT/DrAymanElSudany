// Writes docs/SEO-KEYWORDS.md from src/data/seo.js (the single source for page titles, descriptions and keywords).
// Run: npm run seo:table
import { writeFileSync } from 'node:fs';
import { seoPages, seoProcedures, seoArticles } from '../src/data/seo.js';

const PATHS = { home: '/', about: '/about', procedures: '/procedures', 'for-doctors': '/for-doctors', faq: '/faq', contact: '/contact', book: '/book', 'before-your-visit': '/before-your-visit', articles: '/articles', privacy: '/privacy', terms: '/terms' };
const cell = (s) => String(s).replace(/\|/g, '\\|');
const rows = (entries, pathOf) =>
  Object.entries(entries)
    .map(([k, v]) => {
      const [primaryAr, ...restAr] = v.keywords.ar;
      const [primaryEn, ...restEn] = v.keywords.en;
      return `| \`${pathOf(k)}\` | **${cell(primaryAr)}**<br>${cell(restAr.join('، '))} | **${cell(primaryEn)}**<br>${cell(restEn.join(', '))} | ${cell(v.title.ar)}<br>${cell(v.title.en)} | ${cell(v.description.ar)} (${v.description.ar.length})<br>${cell(v.description.en)} (${v.description.en.length}) |`;
    })
    .join('\n');
const head = '| Page | Arabic keywords (primary in bold) | English keywords | Title (brand name is added after it) | Meta description (characters) |\n| --- | --- | --- | --- | --- |';

const md = `# SEO keywords per page

Generated from \`src/data/seo.js\` by \`npm run seo:table\`. Edit that file, then run the command again.

How to use it:

- The **primary keyword** goes in the page's H1 or first paragraph and in the title. Secondary keywords appear naturally in the copy, never stuffed.
- Titles render as "Title | د. أيمن السودانى" (Arabic) or "Title | Dr. Ayman El-Sudany" (English). Keep the title part under about 45 characters.
- Descriptions should stay around 120 to 155 characters.
- Rules: Arabic first, word-final ى, no prices, no promised results, no city or area names (the clinic address appears on /contact only).
- Arabic pages live at \`/path\`, English at \`/en/path\`. Every page sets a canonical link and ar / en / x-default alternates.

## Main pages

${head}
${rows(seoPages, (k) => PATHS[k])}

## Procedure pages

${head}
${rows(seoProcedures, (k) => `/procedures/${k}`)}

## Articles

${head}
${rows(seoArticles, (k) => `/articles/${k}`)}
`;
writeFileSync('docs/SEO-KEYWORDS.md', md);
console.log('[seo-table] docs/SEO-KEYWORDS.md written');
