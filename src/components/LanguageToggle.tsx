'use client';

import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { Languages } from 'lucide-react';

export function LanguageToggle() {
  const { language, setLanguage } = useStore();

  return (
    <div className="flex items-center gap-0.5 sm:gap-1 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm p-0.5 sm:p-1 rounded-full border border-gray-200 dark:border-slate-700/50 shadow-sm shrink-0">
      <button
        onClick={() => setLanguage('en')}
        aria-label="English"
        className={cn(
          "px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 min-h-[36px] min-w-[36px] sm:min-w-0 flex items-center justify-center",
          language === 'en' 
            ? "bg-blue-600 dark:bg-blue-500 text-white shadow-md scale-105" 
            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-700"
        )}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('es')}
        aria-label="Español"
        className={cn(
          "px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 min-h-[36px] min-w-[36px] sm:min-w-0 flex items-center justify-center",
          language === 'es' 
            ? "bg-blue-600 dark:bg-blue-500 text-white shadow-md scale-105" 
            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-700"
        )}
      >
        ES
      </button>
    </div>
  );
}
