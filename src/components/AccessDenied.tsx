'use client';

import Link from "next/link";
import { Lock } from "lucide-react";
import { useStore } from "@/store/useStore";
import { translations } from "@/data/translations";

export function AccessDenied() {
  const { language } = useStore();
  const t = translations[language].accessDenied;

  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center text-center p-4 sm:p-6 md:p-8">
      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4 sm:mb-6 shrink-0">
        <Lock className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" />
      </div>
      <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 px-2">{t.title}</h1>
      <p className="text-gray-500 max-w-md mb-6 sm:mb-8 text-sm sm:text-base px-2">
        {t.message}
      </p>
      <Link 
        href="/"
        className="px-5 sm:px-6 py-2.5 sm:py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-blue-500/30 text-sm sm:text-base"
      >
        {t.returnToMap}
      </Link>
    </div>
  );
}
