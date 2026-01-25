'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { translations } from '@/data/translations';
import styles from './Footer.module.css';
import { Terminal } from 'lucide-react';

const Footer = () => {
  const { language } = useStore();
  const t = translations[language];
  
  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-900 to-black text-white pt-24 sm:pt-28 md:pt-32 pb-8 sm:pb-12 overflow-hidden mt-12 sm:mt-16 font-sans">
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] translate-y-1/2 pointer-events-none" />

      {/* Wave Animation */}
      <div className={styles.footerWave}>
        <svg
          width="100%"
          height="120"
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className={styles.waveSvg}
        >
          <defs>
            <linearGradient id="wave-gradient-footer" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0,90 C180,90 360,50 540,50 C720,50 900,70 1080,70 C1260,70 1440,50 1440,50 L1440,120 L0,120 Z"
            fill="url(#wave-gradient-footer)"
            initial={{ d: "M0,90 C180,90 360,50 540,50 C720,50 900,70 1080,70 C1260,70 1440,50 1440,50 L1440,120 L0,120 Z" }}
            animate={{
              d: [
                "M0,90 C180,90 360,50 540,50 C720,50 900,70 1080,70 C1260,70 1440,50 1440,50 L1440,120 L0,120 Z",
                "M0,80 C180,75 360,55 540,55 C720,55 900,65 1080,65 C1260,65 1440,60 1440,60 L1440,120 L0,120 Z",
                "M0,85 C180,85 360,45 540,45 C720,45 900,75 1080,75 C1260,75 1440,55 1440,55 L1440,120 L0,120 Z",
                "M0,90 C180,90 360,50 540,50 C720,50 900,70 1080,70 C1260,70 1440,50 1440,50 L1440,120 L0,120 Z",
              ],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full min-w-0">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 md:gap-12 mb-10 sm:mb-16">
          {/* Brand & Description */}
          <div className="md:col-span-5 space-y-4 sm:space-y-6">
            <Link href="/" className="inline-flex items-center gap-2 sm:gap-3 group">
              <div className="p-2 sm:p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 group-hover:bg-blue-500/20 transition-colors shrink-0">
                <Terminal className="w-6 h-6 sm:w-7 sm:h-7 text-blue-400 group-hover:text-blue-300 transition-colors" />
              </div>
              <span className="text-xl sm:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                TaxHero
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed max-w-md text-base sm:text-lg">
              {t.footer.desc}
            </p>
            <div className="flex gap-3 sm:gap-4 flex-wrap">
              {/* Social placeholders */}
              {['Twitter', 'GitHub', 'LinkedIn'].map((social) => (
                <Link
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full bg-slate-800/50 flex items-center justify-center border border-slate-700/50 hover:bg-blue-500/20 hover:border-blue-500/50 hover:text-blue-400 transition-all duration-300"
                >
                  <span className="sr-only">{social}</span>
                  <div className="w-4 h-4 bg-current opacity-70" />
                </Link>
              ))}
            </div>
          </div>

          {/* Developer Profile - Centerpiece on desktop */}
          <div className="md:col-span-4 flex flex-col items-start md:items-center">
             <div className="relative group cursor-pointer">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full p-1 bg-slate-900 ring-1 ring-white/10 overflow-hidden shrink-0">
                   <div className="w-full h-full rounded-full overflow-hidden relative">
                     {/* Using Next.js Image for optimization if configured, otherwise img */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                     <img 
                        src="/cris.jpg" 
                        alt="CristianScript" 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                     />
                   </div>
                </div>
                {/* Status Indicator */}
                <div className="absolute bottom-2 right-2 w-5 h-5 bg-emerald-500 border-4 border-slate-900 rounded-full z-20">
                  <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75"></span>
                </div>
             </div>
             
             <div className="mt-4 sm:mt-6 text-center md:text-center">
               <p className="text-xs sm:text-sm font-medium text-blue-400 tracking-wider uppercase mb-1">Developed by</p>
               <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">CristianScript</h3>
               <p className="text-slate-400 text-xs sm:text-sm bg-slate-800/50 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full inline-block border border-slate-700/50">
                 Senior Developer
               </p>
             </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4 sm:space-y-6">
            <h4 className="text-base sm:text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/publication-4491" className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500/0 group-hover:bg-blue-500 transition-all" />
                  {t.footer.pub4491}
                </Link>
              </li>
              <li>
                <Link href="/glossary" className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500/0 group-hover:bg-blue-500 transition-all" />
                  {t.footer.glossary}
                </Link>
              </li>
              <li>
                <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500/0 group-hover:bg-blue-500 transition-all" />
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group">
                   <span className="w-1.5 h-1.5 rounded-full bg-blue-500/0 group-hover:bg-blue-500 transition-all" />
                   {t.footer.terms}
                </Link>
              </li>
              <li>
                <Link href="#" className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 p-[1px] rounded-lg group hover:shadow-lg hover:shadow-blue-500/25 transition-all">
                  <div className="px-4 py-2 bg-slate-900 rounded-[7px] group-hover:bg-transparent transition-colors">
                     <span className="bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent group-hover:text-white font-medium">
                       {t.footer.contact}
                     </span>
                  </div>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 sm:pt-8 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-xs sm:text-sm text-slate-500 text-center md:text-left">
          <p>© {new Date().getFullYear()} TaxHero. All rights reserved.</p>
          <p className="flex items-center justify-center gap-1">
            Made with <span className="text-red-500 animate-pulse">❤</span> in Next.js
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
