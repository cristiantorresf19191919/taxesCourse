'use client';

import { useParams, useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import curriculum from '@/data/curriculum.json';
import { SmartText } from '@/components/SmartText';
import { AccessDenied } from '@/components/AccessDenied';
import { translations } from '@/data/translations';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/** Spanish content in curriculum is often placeholder (e.g. IRS 503). Use EN when invalid. */
function isValidSpanishContent(raw: string): boolean {
  return !!raw && !raw.includes('HTTP 503') && !raw.includes('System Busy') && !raw.includes('irs.gov.website.helpdesk');
}

// High quality finance/tax images from Unsplash
const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=2940",
  "https://images.unsplash.com/photo-1586486855514-8c633cc6fd38?auto=format&fit=crop&q=80&w=2940",
  "https://images.unsplash.com/photo-1580519542036-c47de6196ba5?auto=format&fit=crop&q=80&w=2940",
  "https://images.unsplash.com/photo-1628172905620-3de4f92c10b7?auto=format&fit=crop&q=80&w=2940",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=2940",
  "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=2940"
];

export default function WorkoutPage() {
  const { id } = useParams();
  const router = useRouter();
  const { completedModules, completeModule, language } = useStore();
  const [isClient, setIsClient] = useState(false);
  const t = translations[language];

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  interface Module {
    id: string;
    title: string;
    difficulty: string;
    url: string;
    content_en: string;
    content_es?: string;
    glossary_terms: string[];
  }

  const module = (curriculum.modules as Module[]).find((m) => m.id === id);

  if (!module) {
    return <div className="text-center py-12 sm:py-20 px-4 text-base sm:text-lg text-gray-600">{t.workout.moduleNotFound}</div>;
  }

  const globalIndex = curriculum.modules.findIndex((m) => m.id === id);
  const prevModule = globalIndex > 0 ? curriculum.modules[globalIndex - 1] : null;

  // Unlocking logic: First module always unlocked, or if previous is completed
  const isUnlocked = globalIndex === 0 || (prevModule && completedModules.includes(prevModule.id));
  
  if (!isUnlocked) {
    return <AccessDenied />;
  }

  const handleComplete = () => {
    completeModule(module.id);
    router.push('/');
  };

  const useSpanish = language === 'es' && isValidSpanishContent(module.content_es || '');
  const content = useSpanish
    ? (module.content_es as string)
    : module.content_en + (language === 'es' ? '\n\n---\n\n' + t.workout.contentEnFallback : '');

  // Deterministic but random-looking image selection based on module ID char codes
  const imageIndex = module.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % HERO_IMAGES.length;
  const heroImage = HERO_IMAGES[imageIndex];

  const levelKey = module.difficulty.toLowerCase() as keyof typeof t.levelMap;
  const levelLabel = t.levelMap[levelKey] ?? module.difficulty;
  const workoutLabel = t.levelMap.workout ?? 'Workout';

  return (
    <div className="max-w-3xl mx-auto py-6 sm:py-8 px-3 sm:px-4 w-full min-w-0">
      <Link href="/" className="inline-flex items-center text-gray-500 hover:text-blue-600 mb-6 sm:mb-8 transition-colors text-sm sm:text-base">
        <ArrowLeft size={16} className="mr-2 shrink-0" />
        {t.workout.backToMap}
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl sm:rounded-3xl shadow-xl shadow-blue-900/5 overflow-hidden border border-gray-100"
      >
        {/* Dynamic Hero Image */}
        <div className="h-40 sm:h-48 md:h-64 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src={heroImage} 
            alt="Tax and Finance" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
          />
          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 md:left-8 z-20 text-white pr-4">
             <span className="px-2.5 py-1 sm:px-3 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] sm:text-xs font-bold uppercase tracking-wide border border-white/30 mb-2 sm:mb-3 inline-block">
              {levelLabel} {workoutLabel}
            </span>
             <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-display font-bold leading-tight">{module.title}</h1>
          </div>
        </div>

        <div className="p-4 sm:p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            {completedModules.includes(module.id) && (
              <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wide flex items-center gap-1">
                <CheckCircle size={12} />
                {t.workout.completed}
              </span>
            )}
          </div>

          <SmartText content={content} language={language as 'en' | 'es'} />

          <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t flex justify-end">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleComplete}
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold text-base sm:text-lg shadow-lg hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2"
            >
              {completedModules.includes(module.id) ? t.workout.continue : t.workout.completeAndClaim}
              <CheckCircle size={20} className="shrink-0" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
