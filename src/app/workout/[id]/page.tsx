'use client';

import { useParams, useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import curriculum from '@/data/curriculum.json';
import { SmartText } from '@/components/SmartText';
import { AccessDenied } from '@/components/AccessDenied';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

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
    return <div className="text-center py-20">Module not found</div>;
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

  const content = language === 'en' ? module.content_en : (module.content_es || "Contenido en español no disponible. Showing English content.\n\n" + module.content_en);

  // Deterministic but random-looking image selection based on module ID char codes
  const imageIndex = module.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % HERO_IMAGES.length;
  const heroImage = HERO_IMAGES[imageIndex];

  return (
    <div className="max-w-3xl mx-auto py-8">
      <Link href="/" className="inline-flex items-center text-gray-500 hover:text-blue-600 mb-8 transition-colors">
        <ArrowLeft size={16} className="mr-2" />
        Back to Map
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl shadow-xl shadow-blue-900/5 overflow-hidden border border-gray-100"
      >
        {/* Dynamic Hero Image */}
        <div className="h-48 md:h-64 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src={heroImage} 
            alt="Tax and Finance" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
          />
          <div className="absolute bottom-6 left-8 z-20 text-white">
             <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wide border border-white/30 mb-3 inline-block">
              {module.difficulty} Workout
            </span>
             <h1 className="text-3xl md:text-4xl font-display font-bold">{module.title}</h1>
          </div>
        </div>

        <div className="p-8">
          <div className="flex items-center gap-3 mb-8">
            {completedModules.includes(module.id) && (
              <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wide flex items-center gap-1">
                <CheckCircle size={12} />
                Completed
              </span>
            )}
          </div>

          <SmartText content={content} />

          <div className="mt-12 pt-8 border-t flex justify-end">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleComplete}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-blue-500/30 transition-all flex items-center gap-2"
            >
              {completedModules.includes(module.id) ? 'Continue' : 'Complete Workout & Claim XP'}
              <CheckCircle size={20} />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
