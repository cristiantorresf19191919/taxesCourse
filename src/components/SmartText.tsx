'use client';

import React from 'react';
import * as HoverCard from '@radix-ui/react-hover-card';
import { pub4491Definitions, pub4491TermOrder, type Pub4491Lang } from '@/data/pub4491';
import { cn } from '@/lib/utils';
import { BookOpen } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export type SmartTextLang = Pub4491Lang;

interface SmartTextProps {
  content: string;
  className?: string;
  /** Language for glossary hover definitions and "Tax Hero Glossary" / "Glosario Tax Hero" label. */
  language?: SmartTextLang;
}

/** Splits text by glossary terms (longest first), wraps matches in hover cards with EN/ES definitions. */
function GlossaryText({
  text,
  definitions,
  termOrder,
  language,
}: {
  text: string;
  definitions: Record<string, string>;
  termOrder: readonly string[];
  language: SmartTextLang;
}) {
  const terms = termOrder.filter((t) => definitions[t]);
  if (terms.length === 0) return <>{text}</>;

  const regex = new RegExp(
    `(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
    'g'
  );
  const parts = text.split(regex);
  const termSet = new Set(terms);
  const glossaryLabel = language === 'en' ? 'Tax Hero Glossary' : 'Glosario Tax Hero';

  return (
    <>
      {parts.map((part, index) => {
        if (termSet.has(part)) {
          const definition = definitions[part];
          if (!definition) return <span key={index}>{part}</span>;
          return (
            <HoverCard.Root key={`${part}-${index}`} openDelay={200}>
              <HoverCard.Trigger asChild>
                <span
                  className={cn(
                    'cursor-help font-semibold border-b-2 border-blue-500/40 hover:border-blue-600',
                    'text-blue-700 hover:text-blue-800 bg-blue-50/80 hover:bg-blue-100/90 px-0.5 rounded-sm',
                    'inline-block transition-colors'
                  )}
                >
                  {part}
                </span>
              </HoverCard.Trigger>
              <HoverCard.Portal>
                <HoverCard.Content
                  className="z-50 w-80 max-w-[calc(100vw-2rem)] bg-white p-4 rounded-xl shadow-xl border border-blue-100 animate-in fade-in zoom-in-95 duration-200 ring-1 ring-black/5"
                  sideOffset={6}
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-blue-100 text-blue-600 rounded-lg shrink-0">
                        <BookOpen size={16} />
                      </div>
                      <div className="font-bold text-gray-900 truncate">{part}</div>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{definition}</p>
                    <div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mt-1">
                      {glossaryLabel}
                    </div>
                  </div>
                  <HoverCard.Arrow className="fill-white" />
                </HoverCard.Content>
              </HoverCard.Portal>
            </HoverCard.Root>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

export function SmartText({ content, className, language = 'en' }: SmartTextProps) {
  const lang = language as SmartTextLang;
  const definitions = pub4491Definitions[lang];
  const termOrder = [...pub4491TermOrder];

  const glossaryProps = { definitions, termOrder, language: lang };

  return (
    <div className={cn('prose prose-blue max-w-none dark:prose-invert leading-relaxed break-words', className)}>
      <ReactMarkdown
        components={{
          p: ({ children }) => (
            <p className="mb-4 text-gray-700 dark:text-slate-300 text-base sm:text-lg leading-7 sm:leading-8">
              {React.Children.map(children, (child) => {
                if (typeof child === 'string') {
                  return <GlossaryText text={child} {...glossaryProps} />;
                }
                return child;
              })}
            </p>
          ),
          h1: ({ children }) => (
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 dark:text-white mt-6 sm:mt-8 mb-3 sm:mb-4">{children}</h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-800 dark:text-slate-200 mt-6 sm:mt-8 mb-3 sm:mb-4 border-l-4 border-blue-500 dark:border-blue-400 pl-3 sm:pl-4">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-lg sm:text-xl font-display font-bold text-gray-800 dark:text-slate-200 mt-4 sm:mt-6 mb-2 sm:mb-3">{children}</h3>
          ),
          ul: ({ children }) => (
            <ul className="space-y-2 mb-4 sm:mb-6 list-disc list-outside ml-4 sm:ml-5 marker:text-blue-500">
              {children}
            </ul>
          ),
          li: ({ children }) => (
            <li className="pl-1 text-base sm:text-lg">
              <span className="text-gray-700 dark:text-slate-300">
                {React.Children.map(children, (child) => {
                  if (typeof child === 'string') {
                    return <GlossaryText text={child} {...glossaryProps} />;
                  }
                  return child;
                })}
              </span>
            </li>
          ),
          a: ({ href, children }) => {
            if (!href) return <span className="text-gray-500 dark:text-slate-400">{children}</span>;
            if (
              href.includes('.jsp') ||
              (href.match(/\d{2}_\d{2}_\d{3}/) && !href.startsWith('http'))
            ) {
              const idMatch = href.match(/(\d{2}_\d{2}_\d{3})/);
              if (idMatch) {
                return (
                  <a
                    href={`/workout/${idMatch[1]}`}
                    className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 underline decoration-blue-300 dark:decoration-blue-500 underline-offset-2 transition-colors font-medium"
                  >
                    {children}
                  </a>
                );
              }
            }
            return (
              <a
                href={href}
                className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 underline decoration-blue-300 dark:decoration-blue-500 underline-offset-2 transition-colors font-medium"
              >
                {children}
              </a>
            );
          },
          img: ({ src, alt }) => {
            if (typeof src !== 'string' || !src) return null;
            if (src.includes('pixel.png')) return null;
            if (src.startsWith('http')) {
              return (
                <figure className="my-6 sm:my-8 rounded-xl overflow-hidden shadow-lg border border-gray-100 max-w-full">
                  <img src={src} alt={alt || ''} className="w-full h-auto object-cover max-w-full" />
                  {alt && (
                    <figcaption className="text-center text-xs sm:text-sm text-gray-500 mt-2 p-2 bg-gray-50 break-words">
                      {alt}
                    </figcaption>
                  )}
                </figure>
              );
            }
            return null;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
