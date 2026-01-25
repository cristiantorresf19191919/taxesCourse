'use client';

import { useStore } from '@/store/useStore';
import { pub4491Content, pub4491Definitions, pub4491TermOrder } from '@/data/pub4491';
import { Abbreviation, AbbreviationText } from '@/components/Abbreviation';
import { Publication4491Content } from '@/components/Publication4491Content';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FileText, Shield, BookOpen, AlertTriangle, ExternalLink, Scale, BookMarked } from 'lucide-react';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export default function Publication4491Page() {
  const { language } = useStore();
  const lang = language as 'en' | 'es';
  const c = pub4491Content[lang];
  const defs = pub4491Definitions[lang];

  return (
    <div className="pb-16 sm:pb-24 px-3 sm:px-4 w-full min-w-0">
      {/* Hero */}
      <motion.section
        variants={container}
        initial="hidden"
        animate="show"
        className="relative rounded-2xl sm:rounded-3xl overflow-hidden mb-8 sm:mb-14 shadow-2xl"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.03)_0%,transparent_50%)]" />
        <div className="relative z-10 px-4 py-10 sm:px-8 sm:py-16 md:px-14 md:py-20 text-center">
          <motion.div variants={item} className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/10 backdrop-blur border border-white/20 text-blue-100 text-xs sm:text-sm font-medium mb-4 sm:mb-6">
            <FileText size={16} className="sm:w-[18px] sm:h-[18px]" />
            {lang === 'en' ? 'IRS Training Guide' : 'Guía de Capacitación IRS'}
          </motion.div>
          <motion.h1
            variants={item}
            className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-2 sm:mb-3 tracking-tight px-2"
          >
            {c.title}
          </motion.h1>
          <motion.p
            variants={item}
            className="text-base sm:text-xl md:text-2xl text-blue-200/90 font-medium px-2"
          >
            {c.subtitle}
          </motion.p>
        </div>
      </motion.section>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-10 sm:space-y-14 max-w-5xl mx-auto"
      >
        {/* Overview */}
        <motion.section variants={item} className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-900 flex items-center gap-2 sm:gap-3 flex-wrap">
            <div className="p-1.5 sm:p-2 rounded-xl bg-blue-100 text-blue-600 shrink-0">
              <BookOpen size={20} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <span>{c.overview.heading}</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            <AbbreviationText text={c.overview.body} language={lang} />
          </p>
        </motion.section>

        {/* Volunteer Standards of Conduct */}
        <motion.section variants={item} className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-900 flex items-center gap-2 sm:gap-3 flex-wrap">
            <div className="p-1.5 sm:p-2 rounded-xl bg-emerald-100 text-emerald-600 shrink-0">
              <Shield size={20} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <span>{c.vsc.heading}</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            <AbbreviationText text={c.vsc.intro} language={lang} />
          </p>
          <div className="grid gap-3 sm:gap-4 sm:grid-cols-2">
            {c.vsc.standards.map((s, i) => (
              <motion.div
                key={s.num}
                variants={item}
                className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-white border border-gray-200/80 shadow-sm hover:shadow-md hover:border-blue-200/60 transition-all"
              >
                <div className="flex items-start gap-3">
                  <span className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold text-xs sm:text-sm flex items-center justify-center">
                    {s.num.replace('VSC ', '')}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">{s.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{s.detail}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Form 13615 */}
        <motion.section variants={item} className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-900 flex items-center gap-2 sm:gap-3 flex-wrap">
            <div className="p-1.5 sm:p-2 rounded-xl bg-amber-100 text-amber-600 shrink-0">
              <FileText size={20} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <span>{c.form13615.heading}</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            <AbbreviationText text={c.form13615.body} language={lang} />
          </p>
        </motion.section>

        {/* Full guide CTA — content lives on /publication-4491/guide */}
        <motion.section variants={item}>
          <Link
            href="/publication-4491/guide"
            className="group flex flex-col sm:flex-row items-center gap-4 p-6 sm:p-8 rounded-2xl border border-blue-200/80 bg-gradient-to-br from-blue-50/80 to-white hover:from-blue-100/80 hover:border-blue-300/80 transition-all shadow-sm hover:shadow-md"
          >
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600 group-hover:bg-blue-200/80 transition-colors shrink-0">
              <BookMarked size={28} className="sm:w-8 sm:h-8" />
            </div>
            <div className="text-center sm:text-left min-w-0">
              <h2 className="text-lg sm:text-xl font-display font-bold text-gray-900 mb-1">
                {lang === 'en' ? 'Full guide with sidebar navigation' : 'Guía completa con navegación'}
              </h2>
              <p className="text-sm sm:text-base text-gray-600">
                {lang === 'en'
                  ? 'Browse all topics, images, and jump to any section from the left sidebar.'
                  : 'Explora todos los temas e imágenes y salta a cualquier sección desde la barra lateral.'}
              </p>
            </div>
            <span className="text-blue-600 font-medium text-sm shrink-0 group-hover:underline">
              {lang === 'en' ? 'Open guide →' : 'Abrir guía →'}
            </span>
          </Link>
        </motion.section>

        {/* Certification */}
        <motion.section variants={item} className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-900 flex items-center gap-2 sm:gap-3 flex-wrap">
            <div className="p-1.5 sm:p-2 rounded-xl bg-violet-100 text-violet-600 shrink-0">
              <Scale size={20} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <span>{c.certification.heading}</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            <AbbreviationText text={c.certification.body} language={lang} />
          </p>
        </motion.section>

        {/* Consequences */}
        <motion.section variants={item} className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-900 flex items-center gap-2 sm:gap-3 flex-wrap">
            <div className="p-1.5 sm:p-2 rounded-xl bg-red-100 text-red-600 shrink-0">
              <AlertTriangle size={20} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <span>{c.consequences.heading}</span>
          </h2>
          <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-red-50/80 border border-red-200/60">
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              <AbbreviationText text={c.consequences.body} language={lang} />
            </p>
          </div>
        </motion.section>

        {/* Abbreviations note */}
        <motion.section variants={item} className="rounded-xl sm:rounded-2xl bg-gray-100/80 border border-gray-200 p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-display font-bold text-gray-900 mb-2">
            {c.abbreviations.heading}
          </h2>
          <p className="text-sm sm:text-base text-gray-600">{c.abbreviations.subheading}</p>
          <div className="mt-3 sm:mt-4 flex flex-wrap gap-x-2 gap-y-1.5 text-sm sm:text-base">
            {pub4491TermOrder.filter((t) => defs[t]).map((term, idx, arr) => (
              <span key={term} className="inline-flex items-center gap-x-2">
                <Abbreviation term={term} language={lang}>
                  {term}
                </Abbreviation>
                {idx < arr.length - 1 && <span className="text-gray-400" aria-hidden>, </span>}
              </span>
            ))}
          </div>
        </motion.section>

        {/* Full Publication Content */}
        <motion.section variants={item} className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-900 flex items-center gap-2 sm:gap-3 flex-wrap">
              <div className="p-1.5 sm:p-2 rounded-xl bg-indigo-100 text-indigo-600 shrink-0">
                <BookOpen size={20} className="sm:w-[22px] sm:h-[22px]" />
              </div>
              <span>{lang === 'en' ? 'Complete Publication 4491 Content' : 'Contenido Completo de la Publication 4491'}</span>
            </h2>
          </div>
          <div className="w-full">
            <Publication4491Content />
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section variants={item} className="text-center pt-2 sm:pt-4">
          <a
            href={c.cta.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm sm:text-base font-semibold shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all hover:scale-[1.02]"
          >
            {c.cta.label}
            <ExternalLink size={18} className="shrink-0" />
          </a>
        </motion.section>
      </motion.div>
    </div>
  );
}
