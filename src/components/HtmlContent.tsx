'use client';

import React, { useMemo } from 'react';
import { cn } from '@/lib/utils';

interface HtmlContentProps {
  htmlContent: string;
  className?: string;
}

/**
 * Component to safely render HTML content with base64 images
 * Sanitizes and styles the content for proper display
 */
export function HtmlContent({ htmlContent, className }: HtmlContentProps) {
  const sanitizedHtml = useMemo(() => {
    if (!htmlContent) return '';

    // Process HTML string directly
    let processed = htmlContent;

    // Remove pixel images and spacer images
    processed = processed.replace(/<img[^>]*(?:pixel\.png|spacer|1x1)[^>]*>/gi, '');

    // Images: block layout only — no float/position so text never wraps or overlaps
    const imgBlockStyle =
      'display: block; float: none; clear: both; max-width: 100%; height: auto; ' +
      'margin: 1.25rem 0; padding: 0; border-radius: 0.5rem; box-shadow: 0 2px 8px rgba(0,0,0,0.06); ' +
      'object-fit: contain; vertical-align: middle;';
    processed = processed.replace(
      /<img([^>]*src=["']data:image\/[^"']*["'][^>]*)>/gi,
      (match, attrs) => {
        const drop = /style=["'][^"']*["']/gi;
        const stripped = attrs.replace(drop, '').replace(/\s+/g, ' ').trim();
        return `<img ${stripped} style="${imgBlockStyle}">`;
      }
    );

    // Remove absolute positioning from paragraphs and spans
    processed = processed.replace(
      /<(p|span)([^>]*style=["']([^"']*)["'][^>]*)>/gi,
      (match, tag, attrs, styleContent) => {
        if (styleContent.includes('position:absolute') || styleContent.includes('position: absolute')) {
          const cleanedStyle = styleContent
            .split(';')
            .filter((s: string) => {
              const trimmed = s.trim().toLowerCase();
              return (
                !trimmed.startsWith('position:') &&
                !trimmed.startsWith('top:') &&
                !trimmed.startsWith('left:') &&
                trimmed.length > 0
              );
            })
            .join('; ');
          
          if (cleanedStyle) {
            return `<${tag}${attrs.replace(/style=["'][^"']*["']/, `style="${cleanedStyle}"`)}>`;
          } else {
            return `<${tag}${attrs.replace(/\s*style=["'][^"']*["']/, '')}>`;
          }
        }
        return match;
      }
    );

    // Process page divs - remove fixed dimensions but keep other styles
    processed = processed.replace(
      /<div([^>]*id=["']page\d+["'][^>]*style=["']([^"']*)["'][^>]*)>/gi,
      (match, attrs, styleContent) => {
        const cleanedStyle = styleContent
          .split(';')
          .filter((s: string) => {
            const trimmed = s.trim().toLowerCase();
            return !trimmed.startsWith('width:') && !trimmed.startsWith('height:') && trimmed.length > 0;
          })
          .join('; ');
        
        if (cleanedStyle) {
          return `<div${attrs.replace(/style=["'][^"']*["']/, `style="${cleanedStyle}"`)}>`;
        } else {
          return `<div${attrs.replace(/\s*style=["'][^"']*["']/, '')}>`;
        }
      }
    );

    // Clean up empty style attributes
    processed = processed.replace(/style=["']\s*["']/gi, '');
    processed = processed.replace(/style=["']\s*;\s*["']/gi, '');

    return processed;
  }, [htmlContent]);

  return (
    <div
      className={cn(
        'html-content prose prose-lg prose-slate max-w-none',
        'text-slate-700 leading-relaxed tracking-[0.01em]',
        '[&_p]:mb-4 [&_p]:text-xl [&_p]:sm:text-2xl [&_p]:leading-[1.7] [&_p]:break-words',
        '[&_img]:max-w-full [&_img]:h-auto [&_img]:my-6 [&_img]:sm:my-8 [&_img]:rounded-xl [&_img]:shadow-sm [&_img]:block [&_img]:mx-auto [&_img]:float-none [&_img]:clear-both [&_img]:object-contain',
        '[&_div[id^="page"]]:mb-8 [&_div[id^="page"]]:sm:mb-10 [&_div[id^="page"]]:pb-8 [&_div[id^="page"]]:sm:pb-10 [&_div[id^="page"]]:border-b [&_div[id^="page"]]:border-slate-200/80 [&_div[id^="page"]]:last:border-b-0',
        '[&_span]:text-slate-700 [&_span]:text-xl [&_span]:sm:text-2xl',
        '[&_b]:font-semibold [&_strong]:font-semibold',
        '[&_sup]:text-base [&_sup]:align-super',
        '[&_hr]:my-8 [&_hr]:sm:my-10 [&_hr]:border-slate-200',
        '[&_*]:max-w-full',
        '[&_h1]:text-slate-900 [&_h2]:text-slate-900 [&_h3]:text-slate-900',
        className
      )}
      dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
    />
  );
}
