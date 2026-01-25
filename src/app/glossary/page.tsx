'use client';

import { useStore } from '@/store/useStore';
import { pub4491Definitions, pub4491TermOrder } from '@/data/pub4491';
import { Abbreviation } from '@/components/Abbreviation';
import { slugifyTerm } from '@/lib/utils';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function GlossaryPage() {
  const { language } = useStore();
  const lang = language as 'en' | 'es';
  const defsEn = pub4491Definitions.en;
  const defsEs = pub4491Definitions.es;
  const terms = pub4491TermOrder.filter((t) => defsEn[t] || defsEs[t]);

  const heading = lang === 'en' ? 'Tax Hero Glossary' : 'Glosario Tax Hero';
  const subheading =
    lang === 'en'
      ? 'Hover any term to see its definition. Click terms in the guide to jump here. All abbreviations have English and Spanish definitions.'
      : 'Pase el cursor sobre cualquier término para ver su definición. Haga clic en los términos de la guía para saltar aquí. Todas las abreviaturas tienen definiciones en inglés y español.';
  const colEn = lang === 'en' ? 'English' : 'Inglés';
  const colEs = lang === 'en' ? 'Spanish' : 'Español';
  const backLabel = lang === 'en' ? 'Back to Home' : 'Volver al Inicio';

  return (
    <div className="max-w-4xl mx-auto py-8 sm:py-12 px-3 sm:px-4 w-full min-w-0">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-6 sm:mb-8 transition-colors text-sm sm:text-base"
      >
        <ArrowLeft size={16} className="shrink-0" />
        {backLabel}
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl sm:rounded-3xl bg-white border border-gray-200 shadow-xl overflow-hidden"
      >
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 px-4 py-8 sm:px-6 sm:py-10 text-white">
          <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3 flex-wrap">
            <div className="p-2 sm:p-2.5 rounded-xl bg-white/20 shrink-0">
              <BookOpen className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold">{heading}</h1>
          </div>
          <p className="text-blue-100 text-sm sm:text-base md:text-lg">{subheading}</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[480px]">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-4 py-3 sm:px-6 sm:py-4 font-semibold text-gray-900 text-sm sm:text-base">
                  {lang === 'en' ? 'Term' : 'Término'}
                </th>
                <th className="px-4 py-3 sm:px-6 sm:py-4 font-semibold text-gray-900 text-sm sm:text-base">{colEn}</th>
                <th className="px-4 py-3 sm:px-6 sm:py-4 font-semibold text-gray-900 text-sm sm:text-base">{colEs}</th>
              </tr>
            </thead>
            <tbody>
              {terms.map((term) => (
                <tr key={term} id={slugifyTerm(term)} className="border-b border-gray-100 hover:bg-gray-50/50 scroll-mt-24">
                  <td className="px-4 py-3 sm:px-6 sm:py-4 align-top text-sm sm:text-base">
                    <Abbreviation term={term} language={lang}>
                      {term}
                    </Abbreviation>
                  </td>
                  <td className="px-4 py-3 sm:px-6 sm:py-4 text-gray-700 leading-relaxed align-top text-sm sm:text-base">
                    {defsEn[term] ?? '—'}
                  </td>
                  <td className="px-4 py-3 sm:px-6 sm:py-4 text-gray-700 leading-relaxed align-top text-sm sm:text-base">
                    {defsEs[term] ?? '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
