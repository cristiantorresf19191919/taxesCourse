'use client';

import React from 'react';
import { useStore } from '@/store/useStore';

export const CourseIntroduction: React.FC = () => {
  const { language } = useStore();
  const isEs = language === 'es';

  const content = {
    title: isEs ? "Introducción al Curso" : "Course Introduction",
    welcome: {
      title: isEs ? "Bienvenido" : "Welcome",
      text: [
        isEs
          ? "Nos complace que haya decidido aprovechar esta experiencia desafiante pero gratificante como un participante importante en el proceso de administración tributaria. Este material de capacitación le presentará los componentes principales del proceso de preparación de declaraciones del Programa de Asistencia Voluntaria para la Preparación de Impuestos sobre la Renta y Asesoría Fiscal para Personas de Edad Avanzada (VITA/TCE)."
          : "We're glad you decided to take advantage of this challenging, yet rewarding, experience as an important player in the tax administration process. This training material will introduce you to the major components of the Volunteer Income Tax Assistance and Tax Counseling for the Elderly (VITA/TCE) return preparation process.",
        isEs
          ? "Su instructor del curso le proporcionará todas las publicaciones técnicas y formularios disponibles requeridos para este curso. Si alguno de los formularios y publicaciones sugeridos no está disponible en el aula o en el sitio, se pueden ver o descargar en IRS.gov."
          : "Your course instructor will provide all the available technical publications and forms required for this course. If any of the suggested forms and publications are not available in the classroom or at the site, they can be viewed or downloaded at IRS.gov.",
      ]
    },
    objectives: {
      title: isEs ? "Objetivos" : "Objectives",
      intro: isEs ? "Al final de esta lección podrá describir:" : "At the end of this lesson you will be able to describe:",
      items: [
        isEs ? "Los diversos niveles del curso y el proceso de certificación" : "The various course levels and certification process",
        isEs ? "Las responsabilidades de un voluntario VITA/TCE, incluida la debida diligencia" : "The responsibilities of a VITA/TCE volunteer, including due diligence",
        isEs ? "Los componentes críticos involucrados en el proceso de preparación de declaraciones" : "The critical components involved in the return preparation process",
        isEs ? "Los recursos disponibles para ayudarle" : "The resources available to assist you",
        isEs ? "Los procedimientos para ayudar a un contribuyente con robo de identidad" : "The procedures for helping a taxpayer with identity theft",
        isEs ? "Capacitación de Coordinador del Sitio para voluntarios que actúan en este rol" : "Site Coordinator Training for volunteers acting in this role",
      ]
    },
    whatWillILearn: {
      title: isEs ? "¿Qué aprenderé?" : "What will I learn?",
      text: [
        isEs
          ? "Para ayudar exitosamente a los contribuyentes a cumplir con sus responsabilidades tributarias, usted debe comprender la ley tributaria y las herramientas disponibles para ayudarle a preparar y presentar declaraciones de impuestos sobre la renta individuales precisas. Una declaración de impuestos es precisa cuando la ley tributaria se aplica correctamente y está libre de errores basándose en su entrevista con el contribuyente, la documentación de respaldo del contribuyente y un Formulario 13614-C completado, Hoja de Entrada/Entrevista y Revisión de Calidad."
          : "To successfully assist taxpayers in satisfying their tax responsibilities, you must understand tax law and the tools available to assist you in preparing and filing accurate individual income tax returns. A tax return is accurate when tax law is applied correctly and it is free from error based on your interview of the taxpayer, the taxpayer's supporting documentation, and a completed Form 13614-C, Intake/Interview and Quality Review Sheet.",
        isEs
          ? "El proceso de preparación de declaraciones VITA/TCE consiste en varios componentes críticos que aprenderá en su clase de capacitación o Link & Learn Taxes (L&LT):"
          : "The VITA/TCE return preparation process consists of several critical components that you will learn in your training class or Link & Learn Taxes (L&LT):",
      ],
      components: [
        isEs ? "Estándares de Conducta para Voluntarios VITA/TCE – Capacitación en Ética" : "VITA/TCE Volunteer Standards of Conduct – Ethics Training",
        isEs ? "Capacitación en ley tributaria – comprensión y aplicación de la ley tributaria" : "Tax law training – understanding and applying tax law",
        isEs ? "Habilidades de investigación – uso de referencias, recursos y herramientas, incluido el software de preparación de declaraciones" : "Research skills – using references, resources, and tools including return preparation software",
        isEs ? "Capacitación en Entrada/Entrevista y Revisión de Calidad" : "Intake/Interview and Quality Review Training",
        isEs ? "Preparación de declaraciones de impuestos" : "Tax return preparation",
        isEs ? "Capacitación de Coordinador del Sitio para voluntarios que actúan en este rol" : "Site Coordinator Training for volunteers acting in this role",
      ],
      note: isEs
        ? "La capacitación en Estándares de Conducta para Voluntarios se encuentra en la Publicación 4961... La capacitación y las pruebas para la Publicación 5101... se encuentran en Link & Learn Taxes."
        : "Volunteer Standards of Conduct training is located in Publication 4961, VITA/TCE Volunteer Standards of Conduct – Ethics Training, and on Link & Learn Taxes. The training and tests for Publication 5101, VITA/TCE Intake/Interview and Quality Review Training and Publication 5088, VITA/TCE Site Coordinator Training are located on Link & Learn Taxes."
    },
    whatDoINeed: {
      title: isEs ? "¿Qué necesito?" : "What do I need?",
      items: [
        "Form 13614-C",
        "Publication 4012",
        "Publication 17",
        "Publication 4961",
        "Publication 5101",
        "Form 6744",
        "Form 13614-C Job Aid in Publication 4012",
        "Form 13615",
        isEs ? "Opcional: Publicación 4299" : "Optional: Publication 4299",
        isEs ? "Acceso a Internet (opcional pero muy recomendado)" : "Internet access (optional but highly recommended)"
      ]
    },
    courseStructure: {
      title: isEs ? "¿Cómo está estructurado el curso?" : "How is the course structured?",
      intro: isEs
        ? "Existe una ruta de certificación en ley tributaria y cursos de especialidad opcionales presentados en esta publicación, cada uno representando un nivel de certificación. Las primeras seis lecciones aplican a todos los niveles de certificación."
        : "There are two tax law certification paths and two optional specialty courses presented in this publication, each representing a level of certification. The first six lessons apply to all levels of certification. Beginning with the Income lessons, the course levels for the subject being covered will be indicated by the following icons:",
      levels: [
        {
          title: "Basic",
          description: isEs ? "Cubre la finalización de declaraciones de tipo asalariado." : "Covers the completion of wage earner type returns.",
          color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
        },
        {
          title: "Advanced",
          description: isEs ? "Cubre la finalización del alcance completo de las declaraciones VITA/TCE." : "Covers the completion of the full scope of VITA/TCE returns.",
          color: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300"
        },
        {
          title: "Military",
          description: isEs ? "Cubre temas aplicables a miembros de las Fuerzas Armadas, Reserva y Guardia Nacional." : "Covers topics applicable to members of the Armed Forces, Reserve, and National Guard.",
          color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
        },
        {
          title: "International",
          description: isEs ? "Cubre temas aplicables a contribuyentes militares y no militares que viven fuera de los Estados Unidos." : "International covers topics applicable to military and non-military taxpayers living outside the United States.",
          color: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300"
        }
      ]
    },
    memorize: isEs
      ? "A diferencia de la mayoría de las clases, no es necesario memorizar mucha información. Puede usar información de IRS.gov, sus materiales del curso y otras fuentes impresas y electrónicas para obtener el conocimiento y las perspectivas que necesita para servir a los contribuyentes que asiste."
      : "Unlike most classes, there is no need to memorize a lot of information. You can use information from IRS.gov, your course materials, and other print and electronic sources to gain the knowledge and insights you need to serve the taxpayers you assist.",
    completion: isEs
      ? "Al completar su curso de estudio, comprenderá completamente cómo aplicar aspectos críticos de cada componente del proceso y completar una declaración precisa para cada contribuyente que asista."
      : "At the completion of your course of study, you will fully understand how to apply critical aspects of each component of the process and complete an accurate return for each taxpayer you assist.",
    thankYou: isEs
      ? "Gracias por su interés en ayudar al IRS a lograr su misión de proporcionar a los contribuyentes de Estados Unidos un servicio de máxima calidad ayudándolos a comprender sus responsabilidades tributarias y aplicando la ley tributaria con integridad y equidad para todos."
      : "Thank you for your interest in helping the IRS achieve its mission of providing America's taxpayers with top quality service by helping them understand their tax responsibilities and by applying the tax law with integrity and fairness to all.",
    letsStart: isEs ? "¡Comencemos!" : "Let's get started!",
  };

  return (
    <div className="space-y-12 p-8 max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
      <header className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
          {content.title}
        </h1>
      </header>

      {/* Welcome Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100">{content.welcome.title}</h2>
        {content.welcome.text.map((p, i) => (
          <p key={i} className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </section>

      {/* Objectives Section */}
      <section className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-lg border border-slate-100 dark:border-slate-700">
        <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 mb-4">{content.objectives.title}</h2>
        <p className="text-slate-700 dark:text-slate-300 mb-4">{content.objectives.intro}</p>
        <ul className="grid gap-2">
          {content.objectives.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-1.5 h-2 w-2 rounded-full bg-blue-500 shrink-0" />
              <span className="text-slate-700 dark:text-slate-300">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* What Will I Learn Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100">{content.whatWillILearn.title}</h2>
        {content.whatWillILearn.text.map((p, i) => (
          <p key={i} className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
        <ul className="list-disc pl-6 space-y-2 mt-4 mb-6">
          {content.whatWillILearn.components.map((item, i) => (
            <li key={i} className="text-slate-700 dark:text-slate-300">{item}</li>
          ))}
        </ul>
        <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border-l-4 border-yellow-400">
          <p className="text-sm text-yellow-800 dark:text-yellow-200 italic">
            {content.whatWillILearn.note}
          </p>
        </div>
      </section>

      {/* What Do I Need Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100">{content.whatDoINeed.title}</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {content.whatDoINeed.items.map((item, i) => (
            <div key={i} className="flex items-center gap-2 p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md shadow-sm">
              <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-slate-700 dark:text-slate-200 font-medium">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Course Structure Section */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100">{content.courseStructure.title}</h2>
        <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          {content.courseStructure.intro}
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {content.courseStructure.levels.map((level, i) => (
            <div key={i} className={`p-4 rounded-xl border ${level.color.includes('bg-') ? '' : 'bg-white dark:bg-slate-800'} ${level.color}`}>
              <h3 className="font-bold text-lg mb-2">{level.title}</h3>
              <p className="text-sm opacity-90">{level.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing Section */}
      <section className="space-y-6 pt-8 border-t border-slate-200 dark:border-slate-800">
        <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-100 dark:border-blue-800">
          <p className="text-lg text-blue-900 dark:text-blue-100 leading-relaxed font-medium">
            {content.memorize}
          </p>
        </div>

        <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          {content.completion}
        </p>

        <div className="mt-8 p-8 bg-slate-50 dark:bg-slate-800/50 rounded-xl text-center">
          <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300 italic mb-6">
            {content.thankYou}
          </p>
          <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full shadow-lg transition-transform transform hover:scale-105">
            {content.letsStart}
          </button>
        </div>
      </section>
    </div>
  );
};
