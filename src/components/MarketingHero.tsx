'use client';

import { motion, Variants } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { translations } from '@/data/translations';

export function MarketingHero() {
  const { language } = useStore();
  const t = translations[language];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 50,
        damping: 20
      }
    },
  };

  const floatingVariant = (delay: number): Variants => ({
    animate: {
      y: [0, -20, 0],
      opacity: [0.3, 0.6, 0.3],
      scale: [1, 1.1, 1],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay,
      },
    }
  });

  return (
    <div className="relative w-full min-h-[500px] sm:min-h-[560px] md:min-h-[600px] lg:min-h-screen flex items-center justify-center shadow-2xl overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.div
           initial={{ scale: 1.1 }}
           animate={{ scale: 1 }}
           transition={{ duration: 1.5, ease: "easeOut" }}
           className="w-full h-full"
        >
          <img 
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=2940"
            alt="Professional Tax Preparation"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-indigo-950/90 to-purple-950/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Floating Elements Animation */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          variants={floatingVariant(0)}
          animate="animate"
          className="absolute top-10 left-10 w-48 h-48 bg-blue-500/20 rounded-full blur-[100px]"
        />
        <motion.div 
          variants={floatingVariant(2)}
          animate="animate"
          className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-[120px]"
        />
        <motion.div 
           variants={floatingVariant(4)}
           animate="animate"
           className="absolute top-1/3 right-1/4 w-32 h-32 bg-indigo-400/20 rounded-full blur-[80px]"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-6xl w-full px-4 py-10 sm:px-6 sm:py-12 md:py-20">
        <motion.div
           variants={containerVariants}
           initial="hidden"
           animate="visible"
           className="min-w-0"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-blue-100 font-medium text-xs sm:text-sm md:text-base mb-4 sm:mb-6 md:mb-8 shadow-lg">
            <Sparkles size={16} className="text-yellow-300 animate-pulse shrink-0" />
            <span>{t.hero.badge}</span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold text-white mb-4 sm:mb-6 md:mb-8 leading-tight tracking-tight drop-shadow-2xl px-2 sm:px-4 break-words"
          >
            {t.hero.titleStart} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-white to-blue-200 bg-[length:200%_auto] animate-gradient">{t.hero.titleHighlight}</span>
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-blue-100/90 mb-8 sm:mb-10 md:mb-12 max-w-4xl mx-auto leading-relaxed text-shadow-sm font-light px-2 sm:px-4"
          >
            {t.hero.description}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 md:gap-6">
            <Link href="#start-journey" className="w-full sm:w-auto">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative overflow-hidden group w-full sm:w-auto px-6 sm:px-8 md:px-10 py-3.5 sm:py-4 md:py-5 bg-white text-blue-900 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base md:text-lg shadow-xl shadow-blue-900/30 hover:shadow-2xl hover:shadow-blue-500/20 transition-all flex items-center justify-center gap-2 sm:gap-3"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {t.hero.startBtn}
                  <ArrowRight size={18} className="sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform shrink-0" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-shimmer" />
              </motion.button>
            </Link>
            
            <motion.button 
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-6 sm:px-8 md:px-10 py-3.5 sm:py-4 md:py-5 bg-transparent border border-white/30 text-white rounded-xl sm:rounded-2xl font-semibold text-sm sm:text-base md:text-lg transition-all backdrop-blur-sm hover:border-white/60"
            >
              {t.hero.exploreBtn}
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
      
      <style jsx global>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 1.5s infinite;
        }
        @keyframes gradient {
           0% { background-position: 0% 50%; }
           50% { background-position: 100% 50%; }
           100% { background-position: 0% 50%; }
        }
        .animate-gradient {
            animation: gradient 6s ease infinite;
        }
      `}</style>
    </div>
  );
}
