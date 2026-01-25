'use client';

import { useStore } from '@/store/useStore';
import { pub4012Content, pub4012Definitions, pub4012TermOrder } from '@/data/pub4012';
import { Abbreviation, AbbreviationText } from '@/components/Abbreviation';
import { motion } from 'framer-motion';
import { FileText, BookOpen, ExternalLink, HelpCircle, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { SmartText } from '@/components/SmartText';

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

const iconColors = [
  'bg-blue-100 text-blue-600',
  'bg-emerald-100 text-emerald-600',
  'bg-amber-100 text-amber-600',
  'bg-violet-100 text-violet-600',
  'bg-rose-100 text-rose-600',
  'bg-indigo-100 text-indigo-600',
  'bg-teal-100 text-teal-600',
  'bg-orange-100 text-orange-600',
];

export default function Publication4012Page() {
  const { language } = useStore();
  const lang = language as 'en' | 'es';
  const c = pub4012Content[lang];
  const defs = pub4012Definitions[lang];

  return (
    <div className="pb-16 sm:pb-24 px-3 sm:px-4 w-full min-w-0">
      {/* Hero */}
      <motion.section
        variants={container}
        initial="hidden"
        animate="show"
        className="relative rounded-2xl sm:rounded-3xl overflow-hidden mb-8 sm:mb-14 shadow-2xl"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-950 to-blue-950" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.03)_0%,transparent_50%)]" />
        <div className="relative z-10 px-4 py-10 sm:px-8 sm:py-16 md:px-14 md:py-20 text-center">
          <motion.div variants={item} className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/10 backdrop-blur border border-white/20 text-blue-100 text-xs sm:text-sm font-medium mb-4 sm:mb-6">
            <FileText size={16} className="sm:w-[18px] sm:h-[18px]" />
            {lang === 'en' ? 'IRS Reference Guide' : 'Guía de Referencia IRS'}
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
        className="space-y-10 sm:space-y-14 max-w-4xl mx-auto"
      >
        {/* Overview */}
        <motion.section variants={item} className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-900 flex items-center gap-2 sm:gap-3 flex-wrap">
            <div className="p-1.5 sm:p-2 rounded-xl bg-blue-100 text-blue-600 shrink-0">
              <BookOpen size={20} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <span>{c.overview.heading}</span>
          </h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              <AbbreviationText text={c.overview.body} language={lang} termOrder={pub4012TermOrder} definitions={defs} />
            </p>
          </div>
        </motion.section>

        {/* Main Content Sections */}
        {c.sections.map((section, sectionIndex) => (
          <motion.section 
            key={sectionIndex} 
            variants={item} 
            className="space-y-6"
          >
            <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-900 flex items-center gap-2 sm:gap-3 flex-wrap">
              <div className={`p-1.5 sm:p-2 rounded-xl shrink-0 ${iconColors[sectionIndex % iconColors.length]}`}>
                {sectionIndex % 4 === 0 && <Info size={20} className="sm:w-[22px] sm:h-[22px]" />}
                {sectionIndex % 4 === 1 && <CheckCircle size={20} className="sm:w-[22px] sm:h-[22px]" />}
                {sectionIndex % 4 === 2 && <HelpCircle size={20} className="sm:w-[22px] sm:h-[22px]" />}
                {sectionIndex % 4 === 3 && <AlertCircle size={20} className="sm:w-[22px] sm:h-[22px]" />}
              </div>
              <span>{section.heading}</span>
            </h2>
            
            {/* Render content - check if it's markdown or plain text */}
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-200/80 shadow-sm">
              {section.content.includes('```') || section.content.includes('#') || section.content.includes('*') ? (
                <SmartText content={section.content} language={lang} />
              ) : (
                <div className="prose prose-lg max-w-none">
                  <p className="text-base sm:text-lg text-gray-700 leading-relaxed whitespace-pre-line">
                    <AbbreviationText text={section.content} language={lang} termOrder={pub4012TermOrder} definitions={defs} />
                  </p>
                </div>
              )}
            </div>

            {/* Subsections */}
            {section.subsections && section.subsections.length > 0 && (
              <div className="space-y-4 mt-6">
                {section.subsections.map((subsection, subIndex) => (
                  <motion.div
                    key={subIndex}
                    variants={item}
                    className="bg-gray-50 rounded-xl p-4 sm:p-5 border border-gray-200/60"
                  >
                    <h3 className="text-lg sm:text-xl font-display font-semibold text-gray-900 mb-2 sm:mb-3">
                      {subsection.heading}
                    </h3>
                    <div className="prose prose-lg max-w-none">
                      {subsection.content.includes('```') || subsection.content.includes('#') || subsection.content.includes('*') ? (
                        <SmartText content={subsection.content} language={lang} />
                      ) : (
                        <p className="text-base text-gray-700 leading-relaxed whitespace-pre-line">
                          <AbbreviationText text={subsection.content} language={lang} termOrder={pub4012TermOrder} definitions={defs} />
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.section>
        ))}

        {/* Abbreviations note */}
        <motion.section variants={item} className="rounded-xl sm:rounded-2xl bg-gray-100/80 border border-gray-200 p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-display font-bold text-gray-900 mb-2">
            {c.abbreviations.heading}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">{c.abbreviations.subheading}</p>
          <div className="flex flex-wrap gap-x-2 gap-y-1.5 text-sm sm:text-base">
            {pub4012TermOrder.filter((t) => defs[t]).map((term, idx, arr) => (
              <span key={term} className="inline-flex items-center gap-x-2">
                <Abbreviation term={term} language={lang}>
                  {term}
                </Abbreviation>
                {idx < arr.length - 1 && <span className="text-gray-400" aria-hidden>, </span>}
              </span>
            ))}
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section variants={item} className="text-center pt-2 sm:pt-4">
          <a
            href={c.cta.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm sm:text-base font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30 transition-all hover:scale-[1.02]"
          >
            {c.cta.label}
            <ExternalLink size={18} className="shrink-0" />
          </a>
        </motion.section>
      </motion.div>
    </div>
  );
}
