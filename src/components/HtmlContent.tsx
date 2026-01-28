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

    // Process images with improved styling
    // Detect image dimensions from style attributes to determine if it's an icon or full image
    processed = processed.replace(
      /<img([^>]*src=["']data:image\/[^"']*["'][^>]*)>/gi,
      (match, attrs) => {
        // Extract width/height from style or attributes
        const styleMatch = attrs.match(/style=["']([^"']*)["']/i);
        const widthMatch = attrs.match(/width=["']?(\d+)/i) || styleMatch?.[1]?.match(/width:\s*(\d+)/i);
        const heightMatch = attrs.match(/height=["']?(\d+)/i) || styleMatch?.[1]?.match(/height:\s*(\d+)/i);
        
        const width = widthMatch ? parseInt(widthMatch[1], 10) : null;
        const height = heightMatch ? parseInt(heightMatch[1], 10) : null;
        
        // Determine if this is likely an icon (small image, typically < 200px)
        // Also check for transform scale which might indicate a scaled-down image
        const hasTransform = styleMatch?.[1]?.includes('transform') || attrs.includes('transform');
        const transformScale = styleMatch?.[1]?.match(/scale\(([\d.]+)\)/i);
        const effectiveWidth = width && transformScale ? width * parseFloat(transformScale[1]) : width;
        const effectiveHeight = height && transformScale ? height * parseFloat(transformScale[1]) : height;
        
        // If no dimensions found, assume it might be an icon (treat as small)
        const isIcon = (!width && !height) ||
                       (effectiveWidth && effectiveWidth < 200) || 
                       (effectiveHeight && effectiveHeight < 200) ||
                       (width && width < 150) || 
                       (height && height < 150);
        
        // Remove old style attribute
        const drop = /style=["'][^"']*["']/gi;
        const stripped = attrs.replace(drop, '').replace(/\s+/g, ' ').trim();
        
        // Determine if image is medium-sized (can wrap) or very large (should be block)
        const isMediumImage = width && width >= 200 && width < 600;
        const isLargeImage = width && width >= 600;
        
        if (isIcon) {
          // Icon styling: float left to allow text wrapping, smaller size
          const iconStyle =
            'float: left; max-width: 120px; max-height: 120px; width: auto; height: auto; ' +
            'margin: 0.25rem 1rem 0.5rem 0; padding: 0.5rem; border-radius: 0.5rem; ' +
            'background: rgba(241, 245, 249, 0.5); box-shadow: 0 1px 3px rgba(0,0,0,0.1); ' +
            'object-fit: contain; shape-outside: margin-box; shape-margin: 0.5rem;';
          return `<img ${stripped} style="${iconStyle}" class="guide-icon">`;
        } else if (isMediumImage) {
          // Medium images: float left to allow text wrapping
          const mediumStyle =
            'float: left; max-width: 45%; width: auto; height: auto; ' +
            'margin: 0.5rem 1.5rem 1rem 0; padding: 0.75rem; border-radius: 0.75rem; ' +
            'box-shadow: 0 2px 8px rgba(0,0,0,0.08); background: rgba(255,255,255,0.5); ' +
            'object-fit: contain; shape-outside: margin-box; shape-margin: 1rem;';
          return `<img ${stripped} style="${mediumStyle}" class="guide-image guide-image-medium">`;
        } else {
          // Large images: block layout (too large to wrap nicely)
          const imgBlockStyle =
            'display: block; float: none; clear: both; max-width: 100%; width: auto; height: auto; ' +
            'margin: 1.5rem auto; padding: 0.75rem; border-radius: 0.75rem; ' +
            'box-shadow: 0 2px 12px rgba(0,0,0,0.08); background: rgba(255,255,255,0.5); ' +
            'object-fit: contain;';
          return `<img ${stripped} style="${imgBlockStyle}" class="guide-image guide-image-large">`;
        }
      }
    );

    // Remove absolute positioning and override dark colors from paragraphs and spans
    processed = processed.replace(
      /<(p|span|b|strong|li|div)([^>]*style=["']([^"']*)["'][^>]*)>/gi,
      (match, tag, attrs, styleContent) => {
        let cleanedStyle = styleContent;
        let needsUpdate = false;
        
        // Remove absolute positioning
        if (cleanedStyle.includes('position:absolute') || cleanedStyle.includes('position: absolute')) {
          cleanedStyle = cleanedStyle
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
          needsUpdate = true;
        }
        
        // Remove or override dark color values that would be invisible in dark mode
        // This will be handled by CSS, but we can remove them to reduce conflicts
        const darkColorPatterns = [
          /color:\s*#000000/gi,
          /color:\s*#000\b/gi,
          /color:\s*rgb\(0,\s*0,\s*0\)/gi,
          /color:\s*rgb\(0,0,0\)/gi,
          /color:\s*#333333/gi,
          /color:\s*#333\b/gi,
          /color:\s*rgb\(51,\s*51,\s*51\)/gi,
          /color:\s*rgb\(51,51,51\)/gi,
        ];
        
        for (const pattern of darkColorPatterns) {
          if (pattern.test(cleanedStyle)) {
            // Remove the color declaration - CSS will handle it
            cleanedStyle = cleanedStyle.replace(pattern, '').replace(/;\s*;/g, ';').trim();
            needsUpdate = true;
          }
        }
        
        if (needsUpdate) {
          if (cleanedStyle && cleanedStyle.length > 0) {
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

    // Ensure paragraphs with floating images have proper overflow handling
    // This allows text to wrap around floated images
    processed = processed.replace(
      /<p([^>]*)>([\s\S]*?<img[^>]*class=["'](?:guide-icon|guide-image-medium)["'][^>]*>[\s\S]*?)<\/p>/gi,
      (match, attrs, content) => {
        // Check if paragraph already has overflow handling
        const hasOverflow = attrs.includes('overflow') || attrs.includes('clear');
        if (hasOverflow) return match;
        
        // Add overflow and clearfix styling to allow text wrapping
        const cleanAttrs = attrs.replace(/style=["']([^"']*)["']/gi, '');
        const existingStyle = attrs.match(/style=["']([^"']*)["']/i)?.[1] || '';
        const newStyle = existingStyle 
          ? `style="${existingStyle}; overflow: hidden; clear: both;"` 
          : 'style="overflow: hidden; clear: both;"';
        return `<p${cleanAttrs} ${newStyle}>${content}</p>`;
      }
    );

    // Note: Full images are already styled with block display and margins via CSS classes
    // The CSS will handle spacing and alignment automatically

    return processed;
  }, [htmlContent]);

  return (
    <div
      className={cn(
        'html-content prose prose-lg prose-slate dark:prose-invert max-w-none',
        'text-foreground leading-relaxed tracking-[0.01em]',
        // Paragraph styling with better spacing and text wrapping support
        '[&_p]:mb-4 [&_p]:text-xl [&_p]:sm:text-2xl [&_p]:leading-[1.7] [&_p]:break-words',
        '[&_p]:text-foreground',
        '[&_p:has(img.guide-icon),&_p:has(img.guide-image-medium)]:overflow-hidden [&_p:has(img.guide-icon),&_p:has(img.guide-image-medium)]:clear-both',
        // Icon styling (small images) - float left for text wrapping
        '[&_.guide-icon]:float-left [&_.guide-icon]:max-w-[120px] [&_.guide-icon]:max-h-[120px] [&_.guide-icon]:w-auto [&_.guide-icon]:h-auto',
        '[&_.guide-icon]:mr-4 [&_.guide-icon]:mb-2 [&_.guide-icon]:mt-1 [&_.guide-icon]:p-2 [&_.guide-icon]:rounded-lg',
        '[&_.guide-icon]:bg-muted/80 [&_.guide-icon]:shadow-sm [&_.guide-icon]:object-contain',
        // Medium image styling - float left for text wrapping
        '[&_.guide-image-medium]:float-left [&_.guide-image-medium]:max-w-[45%] [&_.guide-image-medium]:w-auto [&_.guide-image-medium]:h-auto',
        '[&_.guide-image-medium]:mr-6 [&_.guide-image-medium]:mb-4 [&_.guide-image-medium]:mt-2 [&_.guide-image-medium]:p-3',
        '[&_.guide-image-medium]:rounded-xl [&_.guide-image-medium]:shadow-md [&_.guide-image-medium]:object-contain',
        '[&_.guide-image-medium]:bg-card/60',
        // Large image styling - block layout (no wrapping)
        '[&_.guide-image-large]:max-w-full [&_.guide-image-large]:w-auto [&_.guide-image-large]:h-auto',
        '[&_.guide-image-large]:my-6 [&_.guide-image-large]:sm:my-8 [&_.guide-image-large]:mx-auto [&_.guide-image-large]:p-3',
        '[&_.guide-image-large]:rounded-xl [&_.guide-image-large]:shadow-md [&_.guide-image-large]:block',
        '[&_.guide-image-large]:bg-card/60 [&_.guide-image-large]:object-contain',
        '[&_.guide-image-large]:float-none [&_.guide-image-large]:clear-both',
        // Fallback for images without classes
        '[&_img:not(.guide-icon):not(.guide-image)]:max-w-full [&_img:not(.guide-icon):not(.guide-image)]:h-auto',
        '[&_img:not(.guide-icon):not(.guide-image)]:my-4 [&_img:not(.guide-icon):not(.guide-image)]:rounded-lg',
        '[&_img:not(.guide-icon):not(.guide-image)]:block [&_img:not(.guide-icon):not(.guide-image)]:mx-auto',
        // Page divs
        '[&_div[id^="page"]]:mb-8 [&_div[id^="page"]]:sm:mb-10 [&_div[id^="page"]]:pb-8 [&_div[id^="page"]]:sm:pb-10',
        '[&_div[id^="page"]]:border-b [&_div[id^="page"]]:border-border [&_div[id^="page"]]:last:border-b-0',
        // Text elements
        '[&_span]:text-foreground [&_span]:text-xl [&_span]:sm:text-2xl',
        '[&_b]:font-semibold [&_strong]:font-semibold',
        '[&_sup]:text-base [&_sup]:align-super',
        '[&_hr]:my-8 [&_hr]:sm:my-10 [&_hr]:border-border',
        '[&_*]:max-w-full',
        '[&_h1]:text-foreground [&_h2]:text-foreground [&_h3]:text-foreground',
        // Better spacing for lists
        '[&_ul]:my-4 [&_ul]:space-y-2 [&_li]:mb-2 [&_li]:text-foreground',
        className
      )}
      dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
    />
  );
}
