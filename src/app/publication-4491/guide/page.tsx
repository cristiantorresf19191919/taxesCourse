'use client';

import { useCallback, useState } from 'react';
import Link from 'next/link';
import { Publication4491GuideContent, pub4491Toc, type SectionChunk } from '@/components/Publication4491GuideContent';
import { BookOpen, ChevronLeft, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useStore } from '@/store/useStore';
import { translations } from '@/data/translations';

const firstSlug = pub4491Toc[0]?.slug ?? null;

export default function Publication4491GuidePage() {
  const { language } = useStore();
  const lang = language as 'en' | 'es';
  const t = translations[lang];
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const handleContentReady = useCallback((sections: SectionChunk[]) => {
    if (sections.length) setActiveSlug((prev) => (prev ? prev : firstSlug ?? sections[0].slug));
  }, []);

  const selectSection = useCallback((slug: string) => {
    setActiveSlug(slug);
  }, []);

  const toggleSidebar = useCallback(() => {
    setIsSidebarCollapsed((prev) => !prev);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 w-full min-w-0 -mx-3 sm:-mx-4 px-3 sm:px-4 lg:mx-0 lg:px-0 lg:max-w-[calc(100vw-2rem)] xl:max-w-7xl relative">
      {/* Sidebar toggle button - visible when collapsed */}
      {isSidebarCollapsed && (
        <button
          onClick={toggleSidebar}
          className="fixed left-4 top-24 z-40 lg:sticky lg:top-24 lg:self-start h-fit p-2.5 rounded-xl bg-card border border-border shadow-sm hover:bg-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          aria-label={lang === 'es' ? 'Mostrar navegación' : 'Show navigation'}
        >
          <Menu className="w-5 h-5 text-muted-foreground" />
        </button>
      )}

      {/* Back link + sidebar */}
      <aside
        className={cn(
          'shrink-0 space-y-4 transition-all duration-300 ease-in-out',
          isSidebarCollapsed
            ? 'hidden lg:block lg:w-0 lg:opacity-0 lg:overflow-hidden lg:pointer-events-none'
            : 'block lg:w-64 xl:w-72'
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/publication-4491"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg py-1 -ml-1"
          >
            <ChevronLeft className="w-4 h-4" />
            {t.guide.backToPub}
          </Link>
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label={lang === 'es' ? 'Ocultar navegación' : 'Hide navigation'}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
        <nav
          className="rounded-2xl border border-border bg-card/90 backdrop-blur-sm p-3.5 shadow-sm lg:sticky lg:top-24 max-h-64 lg:max-h-[calc(100vh-7rem)] overflow-y-auto"
          aria-label="Guide sections"
        >
          <div className="flex items-center justify-between gap-2 text-muted-foreground mb-3 pb-2.5 border-b border-border">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 shrink-0 text-muted-foreground" />
              <span className="text-xs font-semibold uppercase tracking-wider">{t.guide.contents}</span>
            </div>
            <button
              onClick={toggleSidebar}
              className="hidden lg:flex p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
              aria-label={lang === 'es' ? 'Colapsar navegación' : 'Collapse navigation'}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
          <ul className="space-y-0.5 text-sm">
            {pub4491Toc.map(({ slug, title, titleEs }) => (
              <li key={slug}>
                <button
                  type="button"
                  onClick={() => selectSection(slug)}
                  aria-current={activeSlug === slug ? 'location' : undefined}
                  className={cn(
                    'w-full text-left py-2.5 px-3 rounded-xl transition-all duration-200 truncate block',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2',
                    activeSlug === slug
                      ? 'bg-muted text-foreground font-medium shadow-sm'
                      : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                  )}
                >
                  {lang === 'es' ? titleEs : title}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main content */}
      <div
        className={cn(
          'flex-1 min-w-0 transition-all duration-300',
          isSidebarCollapsed ? 'lg:max-w-full' : 'max-w-4xl'
        )}
        role="region"
        aria-label={t.guide.guideContent}
      >
        <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden min-h-[50vh]">
          <div className="p-6 sm:p-8 md:p-10 lg:p-12 lg:pr-14 bg-gradient-to-b from-card to-muted/30">
            <Publication4491GuideContent activeSlug={activeSlug} onContentReady={handleContentReady} />
          </div>
        </div>
      </div>
    </div>
  );
}
