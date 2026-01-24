'use client';

import { useStore } from '@/store/useStore';
import { Trophy } from 'lucide-react';
import * as Progress from '@radix-ui/react-progress';
import { motion, AnimatePresence } from 'framer-motion';

export function HeroTracker() {
  const { xp } = useStore();
  
  // Calculate level based on XP (simple formula: level = floor(XP / 500) + 1)
  const level = Math.floor(xp / 500) + 1;
  const progressToNextLevel = (xp % 500) / 500 * 100;

  return (
    <div className="glass flex items-center gap-4 px-6 py-3 rounded-2xl">
      <div className="flex items-center gap-3">
        <div className="relative">
          <motion.div 
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.2, 1] }}
            key={level} // trigger animation on level change
            className="bg-yellow-400 p-2 rounded-full shadow-lg shadow-yellow-400/20"
          >
            <Trophy className="w-5 h-5 text-white" />
          </motion.div>
          <motion.div 
            key={level}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white"
          >
            {level}
          </motion.div>
        </div>
        <div>
          <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Tax Hero Level</div>
          <AnimatePresence mode='wait'>
            <motion.div 
              key={xp}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-sm font-bold text-gray-900"
            >
              {xp} XP
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="h-full w-px bg-gray-200 mx-2" />

      <div className="flex-1 min-w-[120px]">
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-gray-500 font-medium">Next Rank</span>
          <span className="text-blue-600 font-bold">{Math.round(progressToNextLevel)}%</span>
        </div>
        <Progress.Root className="h-2 w-full bg-gray-100 rounded-full overflow-hidden" value={progressToNextLevel}>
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
