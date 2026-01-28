'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HtmlContent } from './HtmlContent';
import { Circles } from 'react-loader-spinner';
import { pub4491Toc, type TocEntry } from '@/data/pub4491Toc';
import { pub4491Definitions, pub4491TermOrder } from '@/data/pub4491';
import { useStore } from '@/store/useStore';
import { translations } from '@/data/translations';
import { cn, slugifyTerm } from '@/lib/utils';

export type SectionChunk = { slug: string; html: string };

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Strip <a href="...">...</a>, keep inner text. */
function stripLinks(html: string): string {
  return html.replace(/<a\s[^>]*href=["'][^"']*["'][^>]*>([\s\S]*?)<\/a>/gi, '$1');
}

/** Skip cover, TOC, and intro pages; start at first "Course Introduction" body section. */
function skipIntroPages(html: string, lang: 'en' | 'es'): string {
  // Try both English and Spanish
  const titles = lang === 'es' 
    ? ['Introducción al Curso', 'Course Introduction']
    : ['Course Introduction', 'Introducción al Curso'];
  
  for (const title of titles) {
    const esc = escapeRegex(title);
    const headingRe = new RegExp(
      `<p\\s[^>]*style=["'][^"']*["'][^>]*>\\s*<b>\\s*<span[^>]*(?:font-size:\\s*15\\.9pt|color:\\s*#0065a4)[^>]*>\\s*${esc}\\s*(?:&#xad;)?\\s*</span>\\s*</b>\\s*</p>`,
      'i'
    );
    const m = html.match(headingRe);
    if (m && typeof m.index === 'number') {
      const before = html.slice(0, m.index);
      const pageStarts = [...before.matchAll(/<hr>\s*<div\s+id=["']page\d+["'][^>]*>/gi)];
      const last = pageStarts[pageStarts.length - 1];
      if (last && typeof last.index === 'number') {
        return html.slice(last.index);
      }
    }
  }
  return html;
}

/** Normalize title for matching (e.g. en-dash variants, soft hyphen). */
function titleVariants(title: string): string[] {
  const v = [title];
  if (title.includes('–')) v.push(title.replace(/–/g, '&#x2013;'));
  if (title.includes('&')) v.push(title.replace(/&/g, '&amp;'));
  return v;
}

/** Regex pattern for optional trailing soft hyphen &#xad; */
const softHyphen = '\\s*(?:&#xad;)?';

/** Section heading style: 15.9pt or 14pt + #0065a4 (body chapter titles). */
const sectionStyle = '(?:font-size:\\s*(?:15\\.9|14)\\.0pt|color:\\s*#0065a4)';

/** Inject <div id="slug"> around first <p> that contains section heading. */
function injectSectionIds(html: string, toc: TocEntry[], lang: 'en' | 'es'): string {
  let processed = html;
  for (const { slug, title, titleEs } of toc) {
    // Try both English and Spanish titles
    const titlesToTry = lang === 'es' ? [titleEs, title] : [title, titleEs];
    for (const titleToMatch of titlesToTry) {
      for (const variant of titleVariants(titleToMatch)) {
        const esc = escapeRegex(variant);
        const re = new RegExp(
          `(<p\\s[^>]*style=["'][^"']*["'][^>]*>\\s*<b>\\s*<span[^>]*${sectionStyle}[^>]*>\\s*${esc}${softHyphen}\\s*</span>\\s*</b>\\s*</p>)`,
          'i'
        );
        const m = processed.match(re);
        if (m) {
          processed = processed.replace(re, `<div id="${slug}" class="guide-section-anchor">$1</div>`);
          break;
        }
      }
    }
  }
  return processed;
}

/** Escape for HTML attribute (e.g. title). */
function escapeAttr(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');
}

/**
 * Replace abbreviation terms in text with <a href="/glossary#slug" class="guide-abbr" title="...">match</a>.
 * Processes only text nodes (splits by tags). Single pass, longest terms first. Hover = title; click = glossary.
 */
function injectAbbreviations(html: string, lang: 'en' | 'es'): string {
  const defs = pub4491Definitions[lang];
  const terms = [...pub4491TermOrder].filter((t) => defs[t]);
  if (terms.length === 0) return html;

  const alternation = terms
    .map((t) => {
      let p = escapeRegex(t);
      if (t.includes('&')) p = p.replace(/\\&/g, '(?:&|&amp;)');
      return p;
    })
    .join('|');
  const re = new RegExp(`(?<![a-zA-Z0-9])(${alternation})(?![a-zA-Z0-9])`, 'gi');

  const normalize = (s: string) => s.replace(/&amp;/g, '&').trim();
  const findByMatch = (match: string) =>
    terms.find(
      (t) =>
        t === match ||
        normalize(match) === t ||
        match.replace(/&amp;/g, '&') === t ||
        (t.length <= 6 && t.toUpperCase() === match.toUpperCase())
    );

  const segments = html.split(/(<[^>]+>)/g);
  let out = '';

  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i]!;
    if (/^<[^>]+>$/.test(seg)) {
      out += seg;
      continue;
    }
    const text = seg.replace(re, (match) => {
      const term = findByMatch(match);
      if (!term) return match;
      const def = defs[term];
      const slug = slugifyTerm(term);
      const title = escapeAttr(def);
      return `<a href="/glossary#${slug}" class="guide-abbr" data-term="${escapeAttr(term)}" title="${title}">${match}</a>`;
    });
    out += text;
  }
  return out;
}

/** Split processed HTML into sections by guide-section-anchor divs. */
function splitHtmlBySections(html: string, toc: TocEntry[]): { slug: string; html: string }[] {
  const out: { slug: string; html: string }[] = [];
  for (let i = 0; i < toc.length; i++) {
    const { slug } = toc[i];
    const re = new RegExp(`<div id="${escapeRegex(slug)}" class="guide-section-anchor">`, 'i');
    const m = html.match(re);
    if (!m || typeof m.index !== 'number') continue;
    const start = m.index;
    let end = html.length;
    const rest = html.slice(start + 1);
    for (let j = i + 1; j < toc.length; j++) {
      const r2 = new RegExp(`<div id="${escapeRegex(toc[j].slug)}" class="guide-section-anchor">`, 'i');
      const m2 = rest.match(r2);
      if (m2 && typeof m2.index === 'number') {
        end = start + 1 + m2.index;
        break;
      }
    }
    out.push({ slug, html: html.slice(start, end) });
  }
  return out;
}

interface Publication4491GuideContentProps {
  activeSlug: string | null;
  onContentReady?: (sections: SectionChunk[]) => void;
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] as const },
};

export function Publication4491GuideContent({ activeSlug, onContentReady }: Publication4491GuideContentProps) {
  const { language, theme } = useStore();
  const lang = language as 'en' | 'es';
  const t = translations[lang];
  const isDark = theme === 'dark';
  const [sections, setSections] = useState<SectionChunk[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const onReadyRef = useRef(onContentReady);
  onReadyRef.current = onContentReady;

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        setLoading(true);
        // Load the full guide HTML file
        const filePath = '/full_guide_p4491.html';
        let res = await fetch(filePath);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const raw = await res.text();
        const bodyMatch = raw.match(/<body[^>]*>([\s\S]*)<\/body>/i);
        const body = bodyMatch ? bodyMatch[1] : raw;
        const stripped = stripLinks(body);
        const skipped = skipIntroPages(stripped, lang);
        const withIds = injectSectionIds(skipped, pub4491Toc, lang);
        const withAbbr = injectAbbreviations(withIds, lang);
        const chunks = splitHtmlBySections(withAbbr, pub4491Toc);
        if (!mounted) return;
        setSections(chunks);
        setError(null);
        onReadyRef.current?.(chunks);
      } catch (e) {
        if (!mounted) return;
        setError(e instanceof Error ? e.message : 'Failed to load');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, [lang]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <Circles
              height={80}
              width={80}
              color={isDark ? "#60a5fa" : "#3b82f6"}
              wrapperStyle={{}}
              wrapperClass=""
              visible={true}
              ariaLabel="circles-loading"
            />
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm">{t.guide.loadingGuide}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl bg-rose-50 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-800 p-6 text-center">
        <p className="text-rose-700 dark:text-rose-300">{t.guide.couldNotLoad} {error}</p>
      </div>
    );
  }

  const active = activeSlug ? sections.find((s) => s.slug === activeSlug) : null;

  return (
    <div className="min-h-[40vh] relative">
      <AnimatePresence mode="wait" initial={false}>
        {active ? (
          <motion.div
            key={active.slug}
            initial={fadeUp.initial}
            animate={fadeUp.animate}
            exit={fadeUp.exit}
            transition={fadeUp.transition}
            className="w-full"
          >
            <HtmlContent
              htmlContent={active.html}
              className={cn(
                '[&_.guide-section-anchor]:pt-0 [&_.guide-section-anchor]:mb-6',
                '[&_.guide-abbr]:cursor-pointer [&_.guide-abbr]:font-semibold [&_.guide-abbr]:border-b-2 [&_.guide-abbr]:border-blue-500/40 [&_.guide-abbr]:dark:border-blue-400/50 [&_.guide-abbr]:hover:border-blue-600 [&_.guide-abbr]:dark:hover:border-blue-400',
                '[&_.guide-abbr]:text-blue-700 [&_.guide-abbr]:dark:text-blue-400 [&_.guide-abbr]:hover:text-blue-800 [&_.guide-abbr]:dark:hover:text-blue-300 [&_.guide-abbr]:bg-blue-50/80 [&_.guide-abbr]:dark:bg-blue-900/40 [&_.guide-abbr]:hover:bg-blue-100/90 [&_.guide-abbr]:dark:hover:bg-blue-900/60 [&_.guide-abbr]:px-0.5 [&_.guide-abbr]:rounded-sm [&_.guide-abbr]:no-underline [&_.guide-abbr]:transition-colors'
              )}
            />
          </motion.div>
        ) : (
          <motion.p
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-slate-500 dark:text-slate-400 text-center py-12"
          >
            {t.guide.selectTopic}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export { pub4491Toc };
