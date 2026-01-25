'use client';

import * as HoverCard from '@radix-ui/react-hover-card';
import { pub4491Definitions, pub4491TermOrder, type Pub4491Lang } from '@/data/pub4491';
import { pub4012Definitions, pub4012TermOrder } from '@/data/pub4012';
import { BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

export type AbbreviationLang = Pub4491Lang;

interface AbbreviationProps {
  term: string;
  language: AbbreviationLang;
  className?: string;
  children?: React.ReactNode;
  definitions?: Record<string, string>;
}

/** Single term with hover definition. Uses pub4491Definitions by default, or pub4012Definitions if provided. */
export function Abbreviation({ term, language, className, children, definitions }: AbbreviationProps) {
  // Use provided definitions or fall back to pub4491, then pub4012
  const defs = definitions || pub4491Definitions[language] || pub4012Definitions[language];
  const definition = defs[term];
  if (!definition) return <>{children ?? term}</>;

  return (
    <HoverCard.Root openDelay={200}>
      <HoverCard.Trigger asChild>
        <span
          className={cn(
            'cursor-help font-semibold border-b-2 border-blue-500/40 hover:border-blue-600',
            'text-blue-700 hover:text-blue-800 bg-blue-50/80 hover:bg-blue-100/90 px-0.5 rounded-sm',
            'inline-block transition-colors',
            className
          )}
        >
          {children ?? term}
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
              <div className="font-bold text-gray-900 truncate">{term}</div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">{definition}</p>
            <div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mt-1">
              {language === 'en' ? 'Tax Hero Glossary' : 'Glosario Tax Hero'}
            </div>
          </div>
          <HoverCard.Arrow className="fill-white" />
        </HoverCard.Content>
      </HoverCard.Portal>
    </HoverCard.Root>
  );
}

/** Splits text by terms (longest first) and wraps matches in Abbreviation. */
export function AbbreviationText({
  text,
  language,
  className,
  termOrder,
  definitions,
}: {
  text: string;
  language: AbbreviationLang;
  className?: string;
  termOrder?: readonly string[];
  definitions?: Record<string, string>;
}) {
  // Use provided termOrder/definitions or fall back to defaults
  const defs = definitions || pub4491Definitions[language] || pub4012Definitions[language];
  const terms = (termOrder || pub4491TermOrder || pub4012TermOrder).filter((t) => defs[t]);
  if (terms.length === 0) return <span className={className}>{text}</span>;

  const regex = new RegExp(
    `(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
    'g'
  );
  const parts = text.split(regex);

  return (
    <span className={className}>
      {parts.map((part, i) => {
        if (terms.includes(part as (typeof terms)[number])) {
          return (
            <Abbreviation key={`${part}-${i}`} term={part} language={language} definitions={defs}>
              {part}
            </Abbreviation>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}
