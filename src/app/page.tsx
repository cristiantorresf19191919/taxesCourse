'use client';
import { LevelMap } from "@/components/LevelMap";
import { MarketingHero } from "@/components/MarketingHero";
import { useStore } from "@/store/useStore";
import { translations } from "@/data/translations";
import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";

export default function Home() {
  const { language } = useStore();
  const t = translations[language];

  return (
    <>
      <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden">
        <MarketingHero />
      </div>
      
      <div className="pb-12 sm:pb-16 md:pb-20 max-w-5xl mx-auto px-3 sm:px-4 w-full min-w-0">
        <div id="start-journey" className="text-center py-8 sm:py-10 md:py-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-3 sm:mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 px-2">
            {t.home.journeyTitle}
          </h1>
          <p className="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto mb-6 sm:mb-8 px-2">
            {t.home.journeyDesc}
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center items-stretch sm:items-center px-2">
            <Link
              href="/publication-4491"
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200/60 text-blue-700 font-medium transition-colors group text-sm sm:text-base"
            >
              <FileText size={18} className="text-blue-600 shrink-0" />
              <span>{t.home.pub4491Link}</span>
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform shrink-0" />
            </Link>
            <Link
              href="/publication-4012"
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/60 text-indigo-700 font-medium transition-colors group text-sm sm:text-base"
            >
              <FileText size={18} className="text-indigo-600 shrink-0" />
              <span>{t.home.pub4012Link}</span>
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform shrink-0" />
            </Link>
          </div>
          <p className="text-xs sm:text-sm text-gray-400 mt-2 max-w-md mx-auto px-4">
            {t.home.pub4491LinkDesc}
          </p>
          <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-md mx-auto px-4">
            {t.home.pub4012LinkDesc}
          </p>
        </div>
      
        <LevelMap />
      </div>
    </>
  );
}
