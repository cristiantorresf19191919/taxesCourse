import { pub4491Definitions, type Pub4491Lang } from './pub4491';

export type Pub4012Lang = Pub4491Lang;

/** All abbreviations used in Publication 4012 content, extending pub4491 definitions. */
export const pub4012Definitions: Record<Pub4012Lang, Record<string, string>> = {
  en: {
    // Inherit all from pub4491 and add Publication 4012 specific terms
    ...pub4491Definitions.en,
  },
  es: {
    // Inherit all from pub4491 and add Publication 4012 specific terms
    ...pub4491Definitions.es,
  },
};

/** Publication 4012 content structure - to be populated with extracted PDF content */
export const pub4012Content: Record<
  Pub4012Lang,
  {
    title: string;
    subtitle: string;
    overview: { heading: string; body: string };
    sections: Array<{
      heading: string;
      content: string;
      subsections?: Array<{ heading: string; content: string }>;
    }>;
    abbreviations: { heading: string; subheading: string };
    cta: { label: string; url: string };
  }
> = {
  en: {
    title: 'Publication 4012',
    subtitle: 'VITA/TCE Tax Year Reference Guide',
    overview: {
      heading: 'Overview',
      body: 'Publication 4012 is the VITA/TCE Volunteer Resource Guide for tax year reference. It provides job aids, scope of service, frequent taxpayer inquiries, quality site requirements, identity theft job aids, and other essential reference materials for VITA/TCE volunteers.',
    },
    sections: [
      // This will be populated with extracted PDF content
      // For now, placeholder structure
      {
        heading: 'Content Loading',
        content: 'The content from Publication 4012 PDF is being processed. Please check back soon or use the download link below to access the PDF directly.',
      },
    ],
    abbreviations: {
      heading: 'Abbreviations',
      subheading: 'Hover or focus any highlighted term to see its definition.',
    },
    cta: { 
      label: 'Download Publication 4012 (PDF)', 
      url: 'https://www.irs.gov/pub/irs-pdf/p4012.pdf' 
    },
  },
  es: {
    title: 'Publication 4012',
    subtitle: 'Guía de Referencia del Año Fiscal VITA/TCE',
    overview: {
      heading: 'Resumen',
      body: 'La Publication 4012 es la Guía de Recursos para Voluntarios VITA/TCE para referencia del año fiscal. Proporciona ayudas de trabajo, alcance del servicio, preguntas frecuentes de contribuyentes, requisitos de calidad del sitio, ayudas de trabajo sobre robo de identidad y otros materiales de referencia esenciales para voluntarios VITA/TCE.',
    },
    sections: [
      {
        heading: 'Cargando Contenido',
        content: 'El contenido del PDF de Publication 4012 se está procesando. Por favor, vuelva pronto o use el enlace de descarga a continuación para acceder al PDF directamente.',
      },
    ],
    abbreviations: {
      heading: 'Abreviaturas',
      subheading: 'Pase el cursor o enfoque cualquier término resaltado para ver su definición.',
    },
    cta: { 
      label: 'Descargar Publication 4012 (PDF)', 
      url: 'https://www.irs.gov/pub/irs-pdf/p4012.pdf' 
    },
  },
};

import { pub4491TermOrder } from './pub4491';

/** Terms to detect in body text for abbreviation tooltips. Order longer phrases first. */
export const pub4012TermOrder = [
  ...pub4491TermOrder,
] as const;
