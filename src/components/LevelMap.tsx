'use client';

import { useStore } from '@/store/useStore';
import curriculum from '../data/curriculum.json';
import { translations, Language } from '@/data/translations';
import { cn } from '@/lib/utils';
import { Lock, CheckCircle, Star, Play } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export function LevelMap() {
  const { completedModules, language } = useStore();
  const t = translations[language];

  const levels = ['Basic', 'Advanced', 'Military', 'International'] as const;
  const masterKeys: Record<(typeof levels)[number], keyof typeof t.levelMap> = {
    Basic: 'masterBasic',
    Advanced: 'masterAdvanced',
    Military: 'masterMilitary',
    International: 'masterInternational',
  };

  interface Module {
    id: string;
    title: string;
    difficulty: string;
    url: string;
    content_en: string;
    content_es?: string;
    glossary_terms: string[];
  }
  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };
  
  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-8 sm:gap-10 md:gap-12 max-w-2xl mx-auto py-8 sm:py-10 md:py-12 px-3 sm:px-4 w-full min-w-0"
    >
      {levels.map((level, levelIndex) => {
        const modules = (curriculum.modules as Module[]).filter(m => m.difficulty === level);
        if (modules.length === 0) return null;

        return (
          <div key={level} className="relative">
            {/* Level Connector Line */}
            {levelIndex < levels.length - 1 && (
               <div className="absolute left-6 sm:left-8 top-14 sm:top-16 bottom-[-32px] sm:bottom-[-48px] w-1 bg-gray-200 dark:bg-slate-700 -z-10" />
            )}

            <motion.div 
              variants={item}
              className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 z-10 shrink-0">
                <span className="text-lg sm:text-xl font-bold">{levelIndex + 1}</span>
              </div>
              <div className="min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{t.levelMap[level.toLowerCase() as keyof typeof t.levelMap] || level} {t.levelMap.training}</h2>
                <p className="text-sm sm:text-base text-gray-500 dark:text-slate-400">{t.levelMap[masterKeys[level]] ?? `${t.levelMap.master} ${t.levelMap[level.toLowerCase() as keyof typeof t.levelMap] || level} ${t.levelMap.concepts}`}</p>
              </div>
            </motion.div>

            <div className="space-y-3 sm:space-y-4 ml-4 sm:ml-6 md:ml-8">
              {modules.map((module, i) => {
                const isCompleted = completedModules.includes(module.id);
                
                const globalIndex = curriculum.modules.findIndex(m => m.id === module.id);
                const prevModule = globalIndex > 0 ? curriculum.modules[globalIndex - 1] : null;
                const isUnlocked = globalIndex === 0 || (prevModule && completedModules.includes(prevModule.id));
                
                // Override for demo: Unlock first 3 modules of each section so user can explore
                // const isUnlocked = true; 

                return (
                  <Link 
                    href={isUnlocked ? `/workout/${module.id}` : '#'}
                    key={module.id}
                  >
                  <motion.div
                    variants={item}
                    whileHover={isUnlocked ? { scale: 1.02, x: 5 } : {}}
                    whileTap={isUnlocked ? { scale: 0.98 } : {}}
                    className={cn(
                      "group relative flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl border-2 transition-colors duration-300",
                      isCompleted 
                        ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800" 
                        : isUnlocked 
                          ? "bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-md cursor-pointer" 
                          : "bg-gray-50 dark:bg-slate-900 border-gray-100 dark:border-slate-800 opacity-60 cursor-not-allowed grayscale"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                      isCompleted ? "bg-green-500 dark:bg-green-600 text-white" : isUnlocked ? "bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 dark:group-hover:bg-blue-500 group-hover:text-white" : "bg-gray-200 dark:bg-slate-700 text-gray-400 dark:text-slate-500"
                    )}>
                      {isCompleted ? <CheckCircle size={20} /> : isUnlocked ? <Play size={20} className="ml-1" /> : <Lock size={20} />}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className={cn("font-bold text-sm break-words", isCompleted ? "text-green-800 dark:text-green-300" : "text-gray-900 dark:text-white")}>
                        {module.title}
                      </h3>
                      {isUnlocked && !isCompleted && (
                         <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-0.5">{t.levelMap.ready} (+100 XP)</p>
                      )}
                      {isCompleted && (
                         <p className="text-xs text-green-600 dark:text-green-400 font-medium mt-0.5">{t.levelMap.completed}</p>
                      )}
                    </div>

                    {isCompleted && (
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="text-yellow-400"
                      >
                        <Star className="fill-current w-5 h-5" />
                      </motion.div>
                    )}
                  </motion.div>
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </motion.div>
  );
}
