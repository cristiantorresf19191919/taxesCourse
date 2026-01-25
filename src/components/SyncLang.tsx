'use client';

import { useEffect } from 'react';
import { useStore } from '@/store/useStore';

/** Syncs document language and dir with store. Ensures lang="es" / lang="en" and typography support. */
export function SyncLang() {
  const { language } = useStore();

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', language);
    root.setAttribute('dir', 'ltr');
  }, [language]);

  return null;
}
