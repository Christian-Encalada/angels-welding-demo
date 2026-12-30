export type Lang = 'en' | 'es';
export type EstimatorCategory = 'gates' | 'stairs' | 'fences' | 'buildings';

export const BUSINESS = {
  name: 'Angels Welding',
  owner: 'Angel Garcia',
  phoneDisplay: '(936) 760-5475',
  phoneHref: 'tel:+19367605475',
  email: 'angelswelding6973@gmail.com',
  emailHref: 'mailto:angelswelding6973@gmail.com',
  cities: ['Conroe', 'Houston', 'Huntsville', 'Cleveland'] as const,
  state: 'TX',
  gateOperators: ['Eagle', 'Viking', 'LiftMaster'] as const,
};

// Verified real editorial/documentary Unsplash photography (HTTP 200 verified)
export const PHOTOS = {
  heroWelding:
    'https://images.unsplash.com/photo-1714504904786-b6732390b206?auto=format&fit=crop&w=1800&q=85',
  spiralStairs:
    'https://images.unsplash.com/photo-1615400014497-55726234cccb?auto=format&fit=crop&w=1200&q=80',
  drivewayGate:
    'https://images.unsplash.com/photo-1600025594874-81ee496feda9?auto=format&fit=crop&w=1200&q=80',
  metalFence:
    'https://images.unsplash.com/photo-1728945090272-a65142df233d?auto=format&fit=crop&w=1200&q=80',
  workshopCraft:
    'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1400&q=80',
};

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  desc: string;
  category: 'architectural' | 'access' | 'structural';
}

export const COPY = {
  en: {
    nav: {
      services: 'Services',
      estimator: 'Project Scope',
      operators: 'Gate Operators',
      contact: 'Contact',
      callNow: 'Call (936) 760-5475',
      bilingualBadge: 'Hablamos Español',
    },
    hero: {
      eyebrow: 'Conroe · Houston · Huntsville · Cleveland, TX',
      headlineLine1: 'Custom Architectural Metalwork',
      headlineLine2: '& Heavy-Duty Welding',
      subhead:
        'Fabricated to measure by Angel Garcia. From spiral stairs and balcony railings to automated driveway gates, metal buildings, gooseneck trailers, and boat welding repairs.',
      primaryCta: 'Request a Quote',
      secondaryCta: 'Plan Project Scope',
      ownerLabel: 'Owner & Fabricator',
      directLineLabel: 'Direct Phone',
      serviceAreaLabel: 'Service Area',
      serviceAreaValue: 'Conroe, Houston, Huntsville & Cleveland, TX',
    },
    operators: {
      eyebrow: 'Automatic Gate Systems',
      title: 'Gate Operator Installation & Integration',
      subtitle:
        'Professional installation and setup for residential and commercial automatic driveway gates.',
      andMore: '& More',
      note: 'Swing & slide operators · Keypads · Remotes · Safety loops',
    },
    services: {
      eyebrow: 'Fabrication Capabilities',
      title: 'Built in Steel. Welded to Last.',
      subtitle:
        'Every piece is measured, cut, welded, and finished for residential, ranch, commercial, and marine applications across Southeast Texas.',
      filters: {
        all: 'All Services',
        architectural: 'Stairs, Railings & Doors',
        access: 'Gates, Operators & Fences',
        structural: 'Buildings, Trailers & Boats',
      },
      items: [
        {
          id: 'spiral-stairs',
          code: '01',
          title: 'Spiral Stairs',
          desc: 'Custom-fabricated steel spiral staircases engineered for tight footprints, lofts, patios, and multi-level residences.',
          category: 'architectural',
        },
        {
          id: 'railings',
          code: '02',
          title: 'Stair & Balcony Railings',
          desc: 'Interior and exterior metal handrails, guardrails, and balcony railings tailored to your architectural style.',
          category: 'architectural',
        },
        {
          id: 'driveway-gates',
          code: '03',
          title: 'Custom Driveway Gates',
          desc: 'Heavy-gauge single and double-swing or slide driveway gates built for residential estates, ranches, and properties.',
          category: 'access',
        },
        {
          id: 'gate-operators',
          code: '04',
          title: 'Automatic Gate Operators',
          desc: 'Installation and servicing of automatic gate openers including Eagle, Viking, LiftMaster, and other trusted brands.',
          category: 'access',
        },
        {
          id: 'metal-fences',
          code: '05',
          title: 'Custom Metal Fences',
          desc: 'Perimeter iron and steel fencing fabricated for security, clean sightlines, and long-term outdoor durability.',
          category: 'access',
        },
        {
          id: 'metal-buildings',
          code: '06',
          title: 'Metal Buildings',
          desc: 'Steel-framed workshops, barns, storage buildings, and commercial structures welded for Texas weather.',
          category: 'structural',
        },
        {
          id: 'metal-doors',
          code: '07',
          title: 'Metal Doors',
          desc: 'Custom security doors, shop entry doors, and architectural iron doors built to exact frame openings.',
          category: 'architectural',
        },
        {
          id: 'gooseneck-trailers',
          code: '08',
          title: 'Gooseneck Trailers',
          desc: 'Custom fabrication, structural reinforcement, ramps, hitches, and heavy welding work for gooseneck trailers.',
          category: 'structural',
        },
        {
          id: 'metal-structures',
          code: '09',
          title: 'Metal Structures',
          desc: 'Carports, patio covers, framing, mezzanines, and custom structural steel fabrications.',
          category: 'structural',
        },
        {
          id: 'boat-repairs',
          code: '10',
          title: 'Boat Welding Repairs',
          desc: 'Structural marine welding repairs for aluminum and steel boat hulls, brackets, towers, and trailer frames.',
          category: 'structural',
        },
      ] as ServiceItem[],
    },
    showcase: {
      eyebrow: 'Material & Craft Focus',
      title: 'Precision Across Four Core Disciplines',
      cards: [
        {
          tag: 'Access & Security',
          title: 'Driveway Gates & Automation',
          caption: 'Custom ironwork paired with Eagle, Viking & LiftMaster operators.',
          photo: PHOTOS.drivewayGate,
          alt: 'Architectural wrought iron gate and metal entryway',
        },
        {
          tag: 'Architectural Steel',
          title: 'Spiral Stairs & Railings',
          caption: 'Custom steel treads, center columns, and stair or balcony railings.',
          photo: PHOTOS.spiralStairs,
          alt: 'Exterior architectural metal spiral staircase',
        },
        {
          tag: 'Perimeter & Framing',
          title: 'Custom Metal Fences & Doors',
          caption: 'Clean structural welds and heavy-gauge steel fencing built to fit.',
          photo: PHOTOS.metalFence,
          alt: 'Architectural metal fencing and railing detail',
        },
        {
          tag: 'Shop & Field Welding',
          title: 'Buildings, Trailers & Boats',
          caption: 'Metal buildings, gooseneck trailers, steel structures, and boat welding repairs.',
          photo: PHOTOS.workshopCraft,
          alt: 'Craftsman welding structural steel in fabrication workshop',
        },
      ],
    },
    estimator: {
      eyebrow: 'Interactive Project Scope Planner',
      title: 'Estimate Your Fabrication Dimensions',
      subtitle:
        'Configure rough dimensions below to outline your project scope before speaking with Angel Garcia. Numbers update live to help you plan materials and send clear specs.',
      tabs: {
        gates: 'Driveway Gate',
        stairs: 'Spiral Stairs',
        fences: 'Metal Fence',
        buildings: 'Metal Building',
      },
      controls: {
        gateWidth: 'Opening Width (ft)',
        gateHeight: 'Gate Height (ft)',
        gateOpener: 'Automatic Operator',
        openerOptions: {
          none: 'Manual Gate Only',
          eagle: 'Include Eagle Operator',
          viking: 'Include Viking Operator',
          liftmaster: 'Include LiftMaster Operator',
        },
        stairHeight: 'Floor-to-Floor Rise (ft)',
        stairDiameter: 'Stair Diameter (in)',
        stairBalcony: 'Add Balcony Railing Run (ft)',
        fenceLength: 'Total Fence Run (linear ft)',
        fenceHeight: 'Fence Height (ft)',
        fenceWalkGate: 'Include Walk-Through Metal Gate',
        bldgWidth: 'Building Width (ft)',
        bldgLength: 'Building Length (ft)',
        bldgHeight: 'Eave Height (ft)',
      },
      readout: {
        badge: 'Live Scope Breakdown',
        primaryMetricLabel: {
          gates: 'Total Gate Area',
          stairs: 'Estimated Steel Treads',
          fences: 'Estimated Steel Posts',
          buildings: 'Covered Footprint',
        },
        secondaryMetricLabel: {
          gates: 'Opening Span',
          stairs: 'Total Railing & Guard',
          fences: 'Total Perimeter Run',
          buildings: 'Exterior Wall Perimeter',
        },
        unitSqFt: 'sq ft',
        unitFt: 'ft',
        unitTreads: 'treads',
        unitPosts: 'posts',
        disclaimer:
          'Planning calculations are based on standard fabrication spacing. Exact measurements, steel gauge, site conditions, and final pricing are confirmed directly by Angel Garcia.',
        sendSpecsCta: 'Send These Specs to Angel',
        copiedFeedback: 'Specs attached to the quote form below.',
      },
    },
    area: {
      eyebrow: 'Southeast Texas Coverage',
      title: 'Serving Conroe, Houston, Huntsville & Cleveland, TX',
      subtitle:
        'Direct communication with owner Angel Garcia from initial measurement through fabrication and installation.',
      cta: 'Call to Schedule a Measurement',
    },
    contact: {
      eyebrow: 'Direct Contact',
      title: 'Speak Directly With Angel Garcia',
      subtitle:
        'Call, email, or send your project details below. Bilingual service available in English and Spanish.',
      cardRole: 'Owner · Angels Welding',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      areaLabel: 'Service Area',
      languagesLabel: 'Languages',
      languagesValue: 'English & Español (Hablamos Español)',
      formTitle: 'Send Project Details',
      nameLabel: 'Your Name',
      namePlaceholder: 'Full name',
      phoneInputLabel: 'Phone Number',
      phonePlaceholder: '(936) 000-0000',
      cityLabel: 'City',
      serviceLabel: 'Project Type',
      detailsLabel: 'Project Notes & Dimensions',
      detailsPlaceholder:
        'Tell us what you need built or repaired (dimensions, gate operator brand, or location)...',
      submitCta: 'Prepare Email to Angels Welding',
      callInstead: 'Or call directly:',
      submittedNote:
        'Your email client has been opened with your project summary. You can also call Angel directly at (936) 760-5475.',
    },
    footer: {
      tagline: 'Custom Welding & Architectural Metal Fabrication · Southeast Texas',
      rights: 'Angels Welding · Owner: Angel Garcia',
    },
  },
  es: {
    nav: {
      services: 'Servicios',
      estimator: 'Planificador',
      operators: 'Motores',
      contact: 'Contacto',
      callNow: 'Llamar (936) 760-5475',
      bilingualBadge: 'Hablamos Español',
    },
    hero: {
      eyebrow: 'Conroe · Houston · Huntsville · Cleveland, TX',
      headlineLine1: 'Herrería Arquitectónica',
      headlineLine2: 'y Soldadura a la Medida',
      subhead:
        'Fabricación directa con Angel Garcia. Escaleras de caracol, barandales, portones eléctricos con motor, cercas de metal, edificios metálicos, trailas gooseneck y reparación de botes.',
      primaryCta: 'Solicitar Cotización',
      secondaryCta: 'Calcular Dimensiones',
      ownerLabel: 'Propietario y Soldador',
      directLineLabel: 'Teléfono Directo',
      serviceAreaLabel: 'Área de Servicio',
      serviceAreaValue: 'Conroe, Houston, Huntsville y Cleveland, TX',
    },
    operators: {
      eyebrow: 'Sistemas de Portones Automáticos',
      title: 'Instalación de Motores para Portones',
      subtitle:
        'Instalación y ajuste profesional de operadores automáticos para entradas residenciales, ranchos y comercios.',
      andMore: 'y Más',
      note: 'Motores abatibles y corredizos · Teclados · Controles · Sensores',
    },
    services: {
      eyebrow: 'Capacidades de Fabricación',
      title: 'Hecho en Acero. Soldado para Durar.',
      subtitle:
        'Cada proyecto se mide, corta, suelda e instala para hogares, ranchos, negocios y embarcaciones en el sureste de Texas.',
      filters: {
        all: 'Todos',
        architectural: 'Escaleras, Barandales y Puertas',
        access: 'Portones, Motores y Cercas',
        structural: 'Edificios, Trailas y Botes',
      },
      items: [
        {
          id: 'spiral-stairs',
          code: '01',
          title: 'Escaleras de Caracol',
          desc: 'Escaleras metálicas de caracol fabricadas a la medida para espacios compactos, patios, terrazas y residencias.',
          category: 'architectural',
        },
        {
          id: 'railings',
          code: '02',
          title: 'Barandales de Escalera y Balcón',
          desc: 'Pasamanos y barandales metálicos interiores y exteriores diseñados para seguridad y estilo arquitectónico.',
          category: 'architectural',
        },
        {
          id: 'driveway-gates',
          code: '03',
          title: 'Portones de Entrada a la Medida',
          desc: 'Portones de acero reforzado abatibles o corredizos para entradas residenciales, ranchos y propiedades.',
          category: 'access',
        },
        {
          id: 'gate-operators',
          code: '04',
          title: 'Motores para Portones Automáticos',
          desc: 'Instalación de operadores automáticos Eagle, Viking, LiftMaster y otras marcas reconocidas.',
          category: 'access',
        },
        {
          id: 'metal-fences',
          code: '05',
          title: 'Cercas de Metal a la Medida',
          desc: 'Cercas perimetrales de hierro y acero fabricadas para brindar protección y durabilidad al exterior.',
          category: 'access',
        },
        {
          id: 'metal-buildings',
          code: '06',
          title: 'Edificios de Metal',
          desc: 'Talleres, bodegas, graneros y estructuras metálicas soldadas para resistir el clima de Texas.',
          category: 'structural',
        },
        {
          id: 'metal-doors',
          code: '07',
          title: 'Puertas de Metal',
          desc: 'Puertas metálicas de seguridad, accesos de taller y puertas de hierro fabricadas al tamaño exacto.',
          category: 'architectural',
        },
        {
          id: 'gooseneck-trailers',
          code: '08',
          title: 'Trailas Gooseneck',
          desc: 'Fabricación a la medida, refuerzos estructurales, rampas, enganches y soldadura pesada para trailas gooseneck.',
          category: 'structural',
        },
        {
          id: 'metal-structures',
          code: '09',
          title: 'Estructuras Metálicas',
          desc: 'Techos metálicos, cocheras, marcos de acero, plataformas y estructuras personalizadas.',
          category: 'structural',
        },
        {
          id: 'boat-repairs',
          code: '10',
          title: 'Reparación de Soldadura en Botes',
          desc: 'Soldadura marina para reparación de cascos de aluminio y acero, soportes, torres y remolques de bote.',
          category: 'structural',
        },
      ] as ServiceItem[],
    },
    showcase: {
      eyebrow: 'Enfoque de Taller',
      title: 'Precisión en Cuatro Áreas Clave',
      cards: [
        {
          tag: 'Acceso y Seguridad',
          title: 'Portones y Automatización',
          caption: 'Herrería a la medida con motores Eagle, Viking y LiftMaster.',
          photo: PHOTOS.drivewayGate,
          alt: 'Portón arquitectónico de hierro forjado',
        },
        {
          tag: 'Acero Arquitectónico',
          title: 'Escaleras de Caracol y Barandales',
          caption: 'Escalones de acero, columna central y barandales para escaleras o balcones.',
          photo: PHOTOS.spiralStairs,
          alt: 'Escalera de caracol metálica exterior',
        },
        {
          tag: 'Perímetro y Accesos',
          title: 'Cercas y Puertas de Metal',
          caption: 'Soldaduras limpias y acero de calibre grueso fabricado a la medida.',
          photo: PHOTOS.metalFence,
          alt: 'Detalle arquitectónico de cerca y barandal metálico',
        },
        {
          tag: 'Taller y Campo',
          title: 'Edificios, Trailas y Botes',
          caption: 'Edificios metálicos, trailas gooseneck, estructuras y soldadura en botes.',
          photo: PHOTOS.workshopCraft,
          alt: 'Soldador trabajando estructura de acero en taller',
        },
      ],
    },
    estimator: {
      eyebrow: 'Planificador Interactivo de Proyecto',
      title: 'Calcula las Dimensiones de tu Proyecto',
      subtitle:
        'Ajusta las medidas aproximadas para organizar el alcance de tu proyecto antes de hablar con Angel Garcia. Los números se actualizan al instante.',
      tabs: {
        gates: 'Portón',
        stairs: 'Escalera Caracol',
        fences: 'Cerca de Metal',
        buildings: 'Edificio de Metal',
      },
      controls: {
        gateWidth: 'Ancho del Portón (pies)',
        gateHeight: 'Altura del Portón (pies)',
        gateOpener: 'Operador Automático',
        openerOptions: {
          none: 'Solo Portón Manual',
          eagle: 'Incluir Motor Eagle',
          viking: 'Incluir Motor Viking',
          liftmaster: 'Incluir Motor LiftMaster',
        },
        stairHeight: 'Altura Piso a Piso (pies)',
        stairDiameter: 'Diámetro de Escalera (pulg)',
        stairBalcony: 'Barandal de Balcón Adicional (pies)',
        fenceLength: 'Largo Total de Cerca (pies lineales)',
        fenceHeight: 'Altura de Cerca (pies)',
        fenceWalkGate: 'Incluir Puerta Peatonal de Metal',
        bldgWidth: 'Ancho del Edificio (pies)',
        bldgLength: 'Largo del Edificio (pies)',
        bldgHeight: 'Altura Lateral (pies)',
      },
      readout: {
        badge: 'Resumen de Medidas',
        primaryMetricLabel: {
          gates: 'Área Total del Portón',
          stairs: 'Escalones de Acero Est.',
          fences: 'Postes de Acero Est.',
          buildings: 'Área Cubierta',
        },
        secondaryMetricLabel: {
          gates: 'Ancho de Apertura',
          stairs: 'Barandal Total',
          fences: 'Perímetro Total',
          buildings: 'Perímetro de Paredes',
        },
        unitSqFt: 'pies²',
        unitFt: 'pies',
        unitTreads: 'escalones',
        unitPosts: 'postes',
        disclaimer:
          'Los cálculos son una referencia de planeación basada en espaciado estándar. Las medidas exactas, calibre de acero y cotización final las confirma directamente Angel Garcia.',
        sendSpecsCta: 'Enviar Estas Medidas a Angel',
        copiedFeedback: 'Medidas agregadas al formulario de contacto.',
      },
    },
    area: {
      eyebrow: 'Cobertura en el Sureste de Texas',
      title: 'Sirviendo a Conroe, Houston, Huntsville y Cleveland, TX',
      subtitle:
        'Trato directo con Angel Garcia desde la medición inicial hasta la fabricación e instalación final.',
      cta: 'Llamar para Agendar Medición',
    },
    contact: {
      eyebrow: 'Contacto Directo',
      title: 'Habla Directamente con Angel Garcia',
      subtitle:
        'Llama, envía un correo o comparte los detalles de tu proyecto abajo. Servicio bilingüe en inglés y español.',
      cardRole: 'Propietario · Angels Welding',
      phoneLabel: 'Teléfono',
      emailLabel: 'Correo',
      areaLabel: 'Área de Servicio',
      languagesLabel: 'Idiomas',
      languagesValue: 'Inglés y Español (Hablamos Español)',
      formTitle: 'Enviar Detalles del Proyecto',
      nameLabel: 'Tu Nombre',
      namePlaceholder: 'Nombre completo',
      phoneInputLabel: 'Teléfono',
      phonePlaceholder: '(936) 000-0000',
      cityLabel: 'Ciudad',
      serviceLabel: 'Tipo de Proyecto',
      detailsLabel: 'Detalles y Medidas',
      detailsPlaceholder:
        'Cuéntanos qué necesitas fabricar o reparar (medidas, marca de motor o ubicación)...',
      submitCta: 'Preparar Correo para Angels Welding',
      callInstead: 'O llama directamente:',
      submittedNote:
        'Se abrió tu correo con el resumen del proyecto. También puedes llamar directamente a Angel al (936) 760-5475.',
    },
    footer: {
      tagline: 'Soldadura a la Medida y Herrería Arquitectónica · Sureste de Texas',
      rights: 'Angels Welding · Propietario: Angel Garcia',
    },
  },
} as const;
