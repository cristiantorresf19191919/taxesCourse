'use client';

import { useStore } from '@/store/useStore';
import { translations } from '@/data/translations';
import { Trophy } from 'lucide-react';
import * as Progress from '@radix-ui/react-progress';
import { motion, AnimatePresence } from 'framer-motion';

export function HeroTracker() {
  const { xp, language } = useStore();
  const t = translations[language];
  
  // Calculate level based on XP (simple formula: level = floor(XP / 500) + 1)
  const level = Math.floor(xp / 500) + 1;
  const progressToNextLevel = (xp % 500) / 500 * 100;

  return (
    <div className="glass flex items-center gap-2 sm:gap-4 px-3 py-2 sm:px-4 sm:py-2.5 md:px-6 md:py-3 rounded-xl sm:rounded-2xl min-w-0">
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <div className="relative">
          <motion.div 
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.2, 1] }}
            key={`trophy-${level}`}
            className="bg-yellow-400 p-1.5 sm:p-2 rounded-full shadow-lg shadow-yellow-400/20"
          >
            <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </motion.div>
          <motion.div 
            key={`badge-${level}`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 bg-red-500 text-white text-[9px] sm:text-[10px] font-bold w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full flex items-center justify-center border-2 border-white"
          >
            {level}
          </motion.div>
        </div>
        <div className="min-w-0">
          <div className="text-[10px] sm:text-xs text-gray-500 dark:text-slate-400 font-semibold uppercase tracking-wider truncate">{t.tracker.levelLabel}</div>
          <AnimatePresence mode='wait'>
            <motion.div 
              key={xp}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white truncate"
            >
              {xp} XP
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="hidden sm:block h-6 w-px bg-gray-200 dark:bg-slate-700 shrink-0" />

      <div className="flex-1 min-w-0 max-w-[140px] sm:max-w-none">
        <div className="flex justify-between text-[10px] sm:text-xs mb-1 sm:mb-1.5">
          <span className="text-gray-500 dark:text-slate-400 font-medium truncate mr-1">{t.tracker.nextRank}</span>
          <span className="text-blue-600 dark:text-blue-400 font-bold shrink-0">{Math.round(progressToNextLevel)}%</span>
        </div>
        <Progress.Root className="h-1.5 sm:h-2 w-full bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden" value={progressToNextLevel}>
          <motion.div 
            className="h-full bg-gradient-to-r from-blue-500 to-indigo-600"
            initial={{ width: 0 }}
            animate={{ width: `${progressToNextLevel}%` }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
          />
        </Progress.Root>
      </div>
    </div>
  );
}
