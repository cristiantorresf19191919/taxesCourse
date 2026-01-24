'use client';

import React from 'react';
import * as HoverCard from '@radix-ui/react-hover-card';
import definitions from '../data/definitions.json';
import { cn } from '@/lib/utils';
import { BookOpen } from 'lucide-react';

interface SmartTextProps {
  content: string;
  className?: string;
}

export function SmartText({ content, className }: SmartTextProps) {
  // Create a regex from the keys in definitions
  const terms = Object.keys(definitions);
  const regex = new RegExp(`\\b(${terms.join('|')})\\b`, 'g');

  const parts = content.split(regex);

  return (
    <div className={cn("prose prose-blue max-w-none dark:prose-invert leading-relaxed", className)}>
      {parts.map((part, index) => {
        if (terms.includes(part)) {
          const definition = definitions[part as keyof typeof definitions];
          return (
            <HoverCard.Root key={index} openDelay={200}>
              <HoverCard.Trigger asChild>
                <span className="cursor-help text-blue-600 font-bold border-b-2 border-blue-600/30 hover:border-blue-600 transition-colors bg-blue-50 px-0.5 rounded-sm">
                  {part}
                </span>
              </HoverCard.Trigger>
              <HoverCard.Portal>
                <HoverCard.Content className="z-50 w-80 bg-white p-4 rounded-xl shadow-xl border border-blue-100 data-[side=bottom]:animate-slideUpAndFade data-[side=right]:animate-slideLeftAndFade data-[side=left]:animate-slideRightAndFade data-[side=top]:animate-slideDownAndFade ring-1 ring-black/5">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                       <div className="p-1.5 bg-blue-100 text-blue-600 rounded-lg">
                         <BookOpen size={16} />
                       </div>
                       <div className="font-bold text-gray-900">{part}</div>
                    </div>
                    <div className="text-sm text-gray-600 leading-relaxed">
                      {definition}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mt-1">
                      Tax Hero Glossary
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
    </div>
  );
}
