export type Pub4491Lang = 'en' | 'es';

/** All abbreviations used in Publication 4491 content, with full definitions in EN and ES. */
export const pub4491Definitions: Record<Pub4491Lang, Record<string, string>> = {
  en: {
    VITA: 'Volunteer Income Tax Assistance. A program offering free tax help to people who generally make $60,000 or less, persons with disabilities, and limited English speaking taxpayers.',
    TCE: 'Tax Counseling for the Elderly. A program that offers free tax help for all taxpayers, particularly those who are 60 years of age and older.',
    VSC: 'Volunteer Standards of Conduct. The six ethical standards all VITA/TCE volunteers must follow and certify annually.',
    QSR: 'Quality Site Requirements. Standards that tax preparation sites must meet to participate in VITA/TCE programs.',
    EFIN: 'Electronic Filing Identification Number. A unique number the IRS assigns to authorized e-file providers.',
    TIGTA: 'Treasury Inspector General for Tax Administration. The federal agency that investigates IRS-related fraud and misconduct.',
    EIC: 'Earned Income Credit. A refundable tax credit for low- to moderate-income working individuals and couples, particularly those with children.',
    AGI: 'Adjusted Gross Income. Gross income minus adjustments to income.',
    MFJ: 'Married Filing Jointly. A filing status for married couples who agree to file a joint return.',
    MFS: 'Married Filing Separately. A filing status for married couples who choose to file separate returns.',
    HOH: 'Head of Household. A filing status for unmarried individuals who pay more than half the cost of keeping up a home for a qualifying person.',
    QW: 'Qualifying Widow(er). A filing status for a surviving spouse with a dependent child.',
    SSN: 'Social Security Number. A nine-digit number issued to U.S. citizens, permanent residents, and temporary (working) residents.',
    ITIN: 'Individual Taxpayer Identification Number. A tax processing number issued by the IRS to individuals who are not eligible for an SSN.',
    ATIN: 'Adoption Taxpayer Identification Number. A temporary nine-digit number issued by the IRS for a child in the process of adoption.',
    PTIN: 'Preparer Tax Identification Number. An identification number that all paid tax return preparers must use on federal returns.',
    'Form 13615': 'Volunteer Standards of Conduct Agreement. All VITA/TCE volunteers must sign this form before volunteering. A coordinator must verify identity with government-issued photo ID.',
    'Form 13614-C': 'Intake/Interview & Quality Review Sheet. Taxpayers complete this form; preparers use it to gather information and ensure quality.',
    'Form 6744': "VITA/TCE Volunteer Assistor's Test/Retest. Contains the Intake/Interview and Quality Review certification test.",
    'Publication 4491': 'VITA/TCE Training Guide. The primary training resource for Link & Learn Taxes volunteers.',
    'Publication 4012': 'VITA/TCE Tax Year Reference Guide. Job aids, scope of service, and reference materials.',
    'Publication 5101': 'Intake/Interview and Quality Review Training. Supports the intake and quality review certification.',
    'Publication 4961': 'Ethics training on the Volunteer Standards of Conduct for VITA/TCE volunteers.',
    'Link & Learn Taxes': 'The IRS self-paced online training program for VITA/TCE volunteers, including Practice Lab and certification tests.',
    'VITA/TCE': 'Volunteer Income Tax Assistance and Tax Counseling for the Elderly. The free tax preparation programs that Publication 4491 supports.',
  },
  es: {
    VITA: 'Asistencia Voluntaria para la Declaración de Impuestos. Programa que ofrece ayuda gratuita a personas que generalmente ganan $60,000 o menos, personas con discapacidades y contribuyentes con inglés limitado.',
    TCE: 'Asesoría Fiscal para Ancianos. Programa que ofrece ayuda fiscal gratuita para todos los contribuyentes, especialmente quienes tienen 60 años o más.',
    VSC: 'Normas de Conducta del Voluntariado. Las seis normas éticas que todos los voluntarios VITA/TCE deben seguir y certificar anualmente.',
    QSR: 'Requisitos de Calidad del Sitio. Normas que los sitios de preparación de impuestos deben cumplir para participar en los programas VITA/TCE.',
    EFIN: 'Número de Identificación para Presentación Electrónica. Número único que el IRS asigna a los proveedores autorizados de e-file.',
    TIGTA: 'Inspector General del Tesoro para la Administración Tributaria. Agencia federal que investiga fraude y conducta indebida relacionada con el IRS.',
    EIC: 'Crédito por Ingreso del Trabajo. Crédito reembolsable para personas y parejas trabajadoras de ingresos bajos a moderados, especialmente con hijos.',
    AGI: 'Ingreso Bruto Ajustado. Ingreso bruto menos los ajustes al ingreso.',
    MFJ: 'Casados que Declaran en Conjunto. Estado de declaración para parejas casadas que presentan una declaración conjunta.',
    MFS: 'Casados que Declaran por Separado. Estado de declaración para parejas casadas que declaran por separado.',
    HOH: 'Jefe de Hogar. Estado de declaración para personas solteras que pagan más de la mitad del costo del hogar para un calificado.',
    QW: 'Viudo(a) Calificado. Estado de declaración para el cónyuge sobreviviente con un hijo dependiente.',
    SSN: 'Número de Seguro Social. Número de nueve dígitos emitido a ciudadanos, residentes permanentes y residentes temporales (trabajadores).',
    ITIN: 'Número de Identificación Personal del Contribuyente. Número de procesamiento fiscal emitido por el IRS a quienes no califican para SSN.',
    ATIN: 'Número de Identificación del Contribuyente para Adopción. Número temporal de nueve dígitos emitido por el IRS para un niño en proceso de adopción.',
    PTIN: 'Número de Identificación del Preparador de Impuestos. Número que todo preparador de impuestos pagado debe usar en declaraciones federales.',
    'Form 13615': 'Acuerdo de Normas de Conducta del Voluntariado. Todos los voluntarios VITA/TCE deben firmar este formulario antes de participar. Un coordinador debe verificar la identidad con identificación oficial con foto.',
    'Form 13614-C': 'Hoja de Entrevista/Recepción y Revisión de Calidad. Los contribuyentes la completan; los preparadores la usan para reunir información y asegurar calidad.',
    'Form 6744': 'Examen/Reexamen del Asistente Voluntario VITA/TCE. Contiene el examen de certificación de Entrevista/Recepción y Revisión de Calidad.',
    'Publication 4491': 'Guía de Capacitación VITA/TCE. El recurso principal de entrenamiento para voluntarios de Link & Learn Taxes.',
    'Publication 4012': 'Guía de Referencia del Año Fiscal VITA/TCE. Ayudas de trabajo, alcance del servicio y materiales de referencia.',
    'Publication 5101': 'Capacitación en Entrevista/Recepción y Revisión de Calidad. Apoya la certificación de recepción y revisión de calidad.',
    'Publication 4961': 'Capacitación en ética sobre las Normas de Conducta del Voluntariado para voluntarios VITA/TCE.',
    'Link & Learn Taxes': 'El programa de capacitación en línea del IRS para voluntarios VITA/TCE, incluyendo Laboratorio de Práctica y exámenes de certificación.',
    'VITA/TCE': 'Asistencia Voluntaria para la Declaración de Impuestos y Asesoría Fiscal para Ancianos. Los programas gratuitos de preparación de impuestos que apoya la Publication 4491.',
  },
};

export const pub4491Content: Record<
  Pub4491Lang,
  {
    title: string;
    subtitle: string;
    overview: { heading: string; body: string };
    vsc: { heading: string; intro: string; standards: { num: string; title: string; detail: string }[] };
    form13615: { heading: string; body: string };
    certification: { heading: string; body: string };
    consequences: { heading: string; body: string };
    abbreviations: { heading: string; subheading: string };
    cta: { label: string; url: string };
  }
> = {
  en: {
    title: 'Publication 4491',
    subtitle: 'VITA/TCE Training Guide',
    overview: {
      heading: 'Overview',
      body: 'Publication 4491 is the official VITA/TCE Training Guide for the Volunteer Income Tax Assistance (VITA) and Tax Counseling for the Elderly (TCE) programs. Link & Learn Taxes is the self-paced online training based on this guide. It covers the certification process, volunteer responsibilities—including due diligence—return preparation, identity theft procedures, and the resources available to help you prepare complete and accurate returns.',
    },
    vsc: {
      heading: 'Volunteer Standards of Conduct (VSC)',
      intro: 'All VITA/TCE volunteers must annually pass the Volunteer Standards of Conduct certification and sign Form 13615 before volunteering. Return preparers, quality reviewers, coordinators, and tax law instructors must also certify in Intake/Interview and Quality Review. The six standards are:',
      standards: [
        {
          num: 'VSC 1',
          title: 'Follow Quality Site Requirements (QSR)',
          detail: 'Adhere to all Quality Site Requirements at your tax preparation site.',
        },
        {
          num: 'VSC 2',
          title: 'No payment or donations',
          detail: 'Do not accept payment, donations, or refund payments for tax return preparation.',
        },
        {
          num: 'VSC 3',
          title: 'No solicitation or misuse of information',
          detail: 'Do not solicit business from taxpayers or use their information for personal benefit.',
        },
        {
          num: 'VSC 4',
          title: 'No false returns',
          detail: 'Do not knowingly prepare false returns.',
        },
        {
          num: 'VSC 5',
          title: 'No criminal or dishonest conduct',
          detail: 'Do not engage in criminal, dishonest, or notoriously disgraceful conduct that negatively affects VITA/TCE programs.',
        },
        {
          num: 'VSC 6',
          title: 'Treat taxpayers professionally',
          detail: 'Treat all taxpayers professionally, courteously, and respectfully.',
        },
      ],
    },
    form13615: {
      heading: 'Form 13615 — Volunteer Standards of Conduct Agreement',
      body: 'Form 13615 is the Volunteer Standards of Conduct Agreement. All volunteers must pass the VSC certification and sign this form before working at a site. The form is not valid until a coordinator, sponsoring partner, instructor, or IRS contact confirms the volunteer’s identity using a government-issued photo ID and signs and dates it. Taxpayers provide completed Form 13614-C and supporting documentation during intake; the Intake/Interview and Quality Review Training (Publication 5101) and Form 6744 support the related certification.',
    },
    certification: {
      heading: 'Certification & Training',
      body: 'Volunteers complete training through Link & Learn Taxes (apps.irs.gov/app/vita/), which includes a Practice Lab for hands-on software experience and an online certification test with immediate scoring. Publication 4012 provides job aids such as Identity Theft Job Aid, Scope of Service, Frequent Taxpayer Inquiries, and Quality Site Requirements. Publication 4961 provides ethics training on the Volunteer Standards of Conduct.',
    },
    consequences: {
      heading: 'Consequences of Violations',
      body: 'Violations of the Volunteer Standards of Conduct can result in removal from all VITA/TCE programs, inclusion in the IRS Volunteer Registry, site deactivation, deactivation of the site’s EFIN, removal of IRS products and equipment, termination of organizational partnerships with the IRS, loss of grant funds, and referral for TIGTA and criminal investigations.',
    },
    abbreviations: {
      heading: 'Abbreviations',
      subheading: 'Hover or focus any highlighted term to see its definition.',
    },
    cta: { label: 'Download Publication 4491 (PDF)', url: 'https://www.irs.gov/pub/irs-pdf/p4491.pdf' },
  },
  es: {
    title: 'Publication 4491',
    subtitle: 'Guía de Capacitación VITA/TCE',
    overview: {
      heading: 'Resumen',
      body: 'La Publication 4491 es la Guía Oficial de Capacitación VITA/TCE para los programas de Asistencia Voluntaria para la Declaración de Impuestos (VITA) y Asesoría Fiscal para Ancianos (TCE). Link & Learn Taxes es la capacitación en línea a su propio ritmo basada en esta guía. Cubre el proceso de certificación, las responsabilidades del voluntario—incluyendo la debida diligencia—la preparación de declaraciones, los procedimientos por robo de identidad y los recursos disponibles para preparar declaraciones completas y correctas.',
    },
    vsc: {
      heading: 'Normas de Conducta del Voluntariado (VSC)',
      intro: 'Todos los voluntarios VITA/TCE deben aprobar cada año la certificación de Normas de Conducta del Voluntariado y firmar el Form 13615 antes de participar. Los preparadores de declaraciones, revisores de calidad, coordinadores e instructores de derecho tributario también deben certificarse en Entrevista/Recepción y Revisión de Calidad. Las seis normas son:',
      standards: [
        {
          num: 'VSC 1',
          title: 'Cumplir los Requisitos de Calidad del Sitio (QSR)',
          detail: 'Respetar todos los Requisitos de Calidad del Sitio en su sitio de preparación de impuestos.',
        },
        {
          num: 'VSC 2',
          title: 'Sin pago ni donaciones',
          detail: 'No aceptar pago, donaciones ni pagos de reembolso por la preparación de declaraciones de impuestos.',
        },
        {
          num: 'VSC 3',
          title: 'Sin solicitar negocio ni uso indebido de información',
          detail: 'No solicitar negocio a los contribuyentes ni usar su información para beneficio personal.',
        },
        {
          num: 'VSC 4',
          title: 'Sin declaraciones falsas',
          detail: 'No preparar a sabiendas declaraciones falsas.',
        },
        {
          num: 'VSC 5',
          title: 'Sin conducta delictiva ni deshonesta',
          detail: 'No incurrir en conducta delictiva, deshonesta o notoriamente vergonzosa que afecte negativamente los programas VITA/TCE.',
        },
        {
          num: 'VSC 6',
          title: 'Tratar a los contribuyentes con profesionalismo',
          detail: 'Tratar a todos los contribuyentes de manera profesional, cortés y respetuosa.',
        },
      ],
    },
    form13615: {
      heading: 'Form 13615 — Acuerdo de Normas de Conducta del Voluntariado',
      body: 'El Form 13615 es el Acuerdo de Normas de Conducta del Voluntariado. Todos los voluntarios deben aprobar la certificación VSC y firmar este formulario antes de trabajar en un sitio. El formulario no es válido hasta que un coordinador, socio patrocinador, instructor o contacto del IRS confirme la identidad del voluntario con una identificación oficial con foto y lo firme y feche. Los contribuyentes proporcionan el Form 13614-C completado y documentación de respaldo durante la recepción; la Capacitación en Entrevista/Recepción y Revisión de Calidad (Publication 5101) y el Form 6744 apoyan la certificación correspondiente.',
    },
    certification: {
      heading: 'Certificación y Capacitación',
      body: 'Los voluntarios completan la capacitación mediante Link & Learn Taxes (apps.irs.gov/app/vita/), que incluye un Laboratorio de Práctica para experiencia práctica con el software y un examen de certificación en línea con puntuación inmediata. La Publication 4012 ofrece ayudas de trabajo como Ayuda contra Robo de Identidad, Alcance del Servicio, Preguntas Frecuentes de Contribuyentes y Requisitos de Calidad del Sitio. La Publication 4961 ofrece capacitación en ética sobre las Normas de Conducta del Voluntariado.',
    },
    consequences: {
      heading: 'Consecuencias de las Violaciones',
      body: 'Las violaciones de las Normas de Conducta del Voluntariado pueden resultar en la exclusión de todos los programas VITA/TCE, inclusión en el Registro de Voluntarios del IRS, desactivación del sitio, desactivación del EFIN del sitio, retiro de productos y equipo del IRS, terminación de acuerdos de colaboración con el IRS, pérdida de fondos de subvención y remisión a TIGTA e investigaciones penales.',
    },
    abbreviations: {
      heading: 'Abreviaturas',
      subheading: 'Pase el cursor o enfoque cualquier término resaltado para ver su definición.',
    },
    cta: { label: 'Descargar Publication 4491 (PDF)', url: 'https://www.irs.gov/pub/irs-pdf/p4491.pdf' },
  },
};

/** Terms to detect in body text for abbreviation tooltips. Order longer phrases first. */
export const pub4491TermOrder = [
  'Publication 5101',
  'Publication 4961',
  'Publication 4012',
  'Publication 4491',
  'Link & Learn Taxes',
  'Form 6744',
  'Form 13614-C',
  'Form 13615',
  'VITA/TCE',
  'VITA',
  'TCE',
  'VSC',
  'QSR',
  'EFIN',
  'TIGTA',
  'EIC',
  'AGI',
  'MFJ',
  'MFS',
  'HOH',
  'QW',
  'SSN',
  'ITIN',
  'ATIN',
  'PTIN',
] as const;
