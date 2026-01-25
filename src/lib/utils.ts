import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

/** Slug for glossary anchor ids and hash links. "Form 13614-C" → "form-13614-c", "VITA/TCE" → "vita-tce". */
export function slugifyTerm(term: string): string {
  return term
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/\//g, '-')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || term.toLowerCase().replace(/\W+/g, '-');
}
