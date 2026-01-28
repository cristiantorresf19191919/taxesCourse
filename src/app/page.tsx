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
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-3 sm:mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 px-2">
            {t.home.journeyTitle}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-6 sm:mb-8 px-2">
            {t.home.journeyDesc}
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center items-stretch sm:items-center px-2">
            <Link
              href="/publication-4491"
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-xl bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 border border-blue-200/60 dark:border-blue-800/50 text-blue-700 dark:text-blue-300 font-medium transition-colors group text-sm sm:text-base"
            >
              <FileText size={18} className="text-blue-600 dark:text-blue-400 shrink-0" />
              <span>{t.home.pub4491Link}</span>
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform shrink-0" />
            </Link>
            <Link
              href="/publication-4012"
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 border border-indigo-200/60 dark:border-indigo-800/50 text-indigo-700 dark:text-indigo-300 font-medium transition-colors group text-sm sm:text-base"
            >
              <FileText size={18} className="text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span>{t.home.pub4012Link}</span>
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform shrink-0" />
            </Link>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground mt-2 max-w-md mx-auto px-4">
            {t.home.pub4491LinkDesc}
          </p>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-md mx-auto px-4">
            {t.home.pub4012LinkDesc}
          </p>
        </div>
      
        <LevelMap />
      </div>
    </>
  );
}
