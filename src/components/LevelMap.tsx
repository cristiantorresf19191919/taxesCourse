'use client';

import { useStore } from '@/store/useStore';
import curriculum from '../data/curriculum.json';
import { cn } from '@/lib/utils';
import { Lock, CheckCircle, Star, Play } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export function LevelMap() {
  const { completedModules } = useStore();

  // Group modules by difficulty/level
  const levels = ['Basic', 'Advanced', 'Military', 'International'];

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
      className="flex flex-col gap-12 max-w-2xl mx-auto py-12 px-4"
    >
      {levels.map((level, levelIndex) => {
        const modules = (curriculum.modules as Module[]).filter(m => m.difficulty === level);
        if (modules.length === 0) return null;

        return (
          <div key={level} className="relative">
            {/* Level Connector Line */}
            {levelIndex < levels.length - 1 && (
               <div className="absolute left-8 top-16 bottom-[-48px] w-1 bg-gray-200 -z-10" />
            )}

            <motion.div 
              variants={item}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 z-10">
                <span className="text-xl font-bold">{levelIndex + 1}</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{level} Training</h2>
                <p className="text-gray-500">Master the {level.toLowerCase()} tax concepts</p>
              </div>
            </motion.div>

            <div className="space-y-4 ml-8">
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
                      "group relative flex items-center gap-4 p-4 rounded-xl border-2 transition-colors duration-300",
                      isCompleted 
                        ? "bg-green-50 border-green-200" 
                        : isUnlocked 
                          ? "bg-white border-gray-200 hover:border-blue-400 hover:shadow-md cursor-pointer" 
                          : "bg-gray-50 border-gray-100 opacity-60 cursor-not-allowed grayscale"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                      isCompleted ? "bg-green-500 text-white" : isUnlocked ? "bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white" : "bg-gray-200 text-gray-400"
                    )}>
                      {isCompleted ? <CheckCircle size={20} /> : isUnlocked ? <Play size={20} className="ml-1" /> : <Lock size={20} />}
                    </div>
                    
                    <div className="flex-1">
                      <h3 className={cn("font-bold text-sm", isCompleted ? "text-green-800" : "text-gray-900")}>
                        {module.title}
                      </h3>
                      {isUnlocked && !isCompleted && (
                         <p className="text-xs text-blue-600 font-medium mt-0.5">Ready to start (+100 XP)</p>
                      )}
                      {isCompleted && (
                         <p className="text-xs text-green-600 font-medium mt-0.5">Completed</p>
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
