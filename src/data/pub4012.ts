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

/** Publication 4012 content structure - full PDF extracted to HTML in public/p4012.html */
export const pub4012Content: Record<
  Pub4012Lang,
  {
    title: string;
    subtitle: string;
    overview: { heading: string; body: string };
    fullPublication: { heading: string; intro: string; openInNewTabLabel: string };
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
    fullPublication: {
      heading: 'Full Publication (PDF → HTML)',
      intro: 'Below is the complete Publication 4012 content extracted from the PDF, including all text and images. Scroll to browse or open in a new tab for full-width viewing.',
      openInNewTabLabel: 'Open full publication in new tab',
    },
    abbreviations: {
      heading: 'Abbreviations',
      subheading: 'Hover or focus any highlighted term to see its definition.',
    },
    cta: {
      label: 'Download Publication 4012 (PDF)',
      url: 'https://www.irs.gov/pub/irs-pdf/p4012.pdf',
    },
  },
  es: {
    title: 'Publication 4012',
    subtitle: 'Guía de Referencia del Año Fiscal VITA/TCE',
    overview: {
      heading: 'Resumen',
      body: 'La Publication 4012 es la Guía de Recursos para Voluntarios VITA/TCE para referencia del año fiscal. Proporciona ayudas de trabajo, alcance del servicio, preguntas frecuentes de contribuyentes, requisitos de calidad del sitio, ayudas de trabajo sobre robo de identidad y otros materiales de referencia esenciales para voluntarios VITA/TCE.',
    },
    fullPublication: {
      heading: 'Publicación Completa (PDF → HTML)',
      intro: 'A continuación figura el contenido completo de la Publication 4012 extraído del PDF, incluidos todos los textos e imágenes. Desplázate para explorar o ábrelo en una nueva pestaña para verlo a ancho completo.',
      openInNewTabLabel: 'Abrir publicación completa en nueva pestaña',
    },
    abbreviations: {
      heading: 'Abreviaturas',
      subheading: 'Pase el cursor o enfoque cualquier término resaltado para ver su definición.',
    },
    cta: {
      label: 'Descargar Publication 4012 (PDF)',
      url: 'https://www.irs.gov/pub/irs-pdf/p4012.pdf',
    },
  },
};

import { pub4491TermOrder } from './pub4491';

/** Terms to detect in body text for abbreviation tooltips. Order longer phrases first. */
export const pub4012TermOrder = [
  ...pub4491TermOrder,
] as const;
