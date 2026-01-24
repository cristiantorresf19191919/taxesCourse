'use client';

import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { Languages } from 'lucide-react';

export function LanguageToggle() {
  const { language, setLanguage } = useStore();

  return (
    <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm p-1 rounded-full border border-gray-200 shadow-sm">
      <button
        onClick={() => setLanguage('en')}
        className={cn(
          "px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300",
          language === 'en' 
            ? "bg-blue-600 text-white shadow-md scale-105" 
            : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
        )}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('es')}
        className={cn(
          "px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300",
          language === 'es' 
            ? "bg-blue-600 text-white shadow-md scale-105" 
            : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
        )}
      >
        ES
      </button>
    </div>
  );
}
