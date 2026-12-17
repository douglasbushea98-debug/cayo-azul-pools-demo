// All copy for both languages. Everything here describes a FICTIONAL business.
export type Lang = 'en' | 'es';

export const business = {
  name: 'Cayo Azul Pool Co.',
  phoneDisplay: '(305) 555-0147',
  phoneHref: 'tel:+13055550147',
  phoneE164: '+13055550147',
  email: 'hello@example.com',
  street: '123 Sample Street (fictional)',
  city: 'Miami',
  region: 'FL',
  zip: '33174',
} as const;

// Approximate coordinates, used only to place pins on the stylized map.
export const areas = [
  { name: 'Kendall', lat: 25.68, lon: -80.35, side: 'left' },
  { name: 'Doral', lat: 25.82, lon: -80.355, side: 'right' },
  { name: 'Coral Gables', lat: 25.724, lon: -80.265, side: 'right' },
  { name: 'Pinecrest', lat: 25.663, lon: -80.305, side: 'right' },
  { name: 'Westchester', lat: 25.75, lon: -80.335, side: 'left' },
  { name: 'South Miami', lat: 25.706, lon: -80.293, side: 'left' },
  { name: 'Palmetto Bay', lat: 25.622, lon: -80.325, side: 'left' },
  { name: 'Cutler Bay', lat: 25.58, lon: -80.345, side: 'left' },
  { name: 'Miami Lakes', lat: 25.91, lon: -80.315, side: 'right' },
  { name: 'Key Biscayne', lat: 25.692, lon: -80.163, side: 'below' },
] as const;

export type ServiceIcon = 'clean' | 'chem' | 'recover' | 'repair' | 'pump' | 'leak';
export type TrustIcon = 'shield' | 'calendar' | 'camera' | 'speech' | 'open';
export type SceneKind = 'algae' | 'tile' | 'storm';

export interface Content {
  meta: { title: string; description: string; ogLocale: string; ogAlt: string };
  skip: string;
  demoBar: string;
  homeLabel: string;
  nav: { label: string; menu: string; items: { href: string; label: string }[] };
  langLabel: string;
  call: string;
  callShort: string;
  quoteCta: string;
  hero: { title: string; sub: string; facts: string[]; art: string };
  services: { title: string; intro: string; items: { icon: ServiceIcon; name: string; text: string }[] };
  areas: { title: string; intro: string; map: string; mapNote: string; outside: string };
  why: {
    title: string;
    intro: string;
    items: { icon: TrustIcon; name: string; text: string }[];
    report: {
      title: string;
      tag: string;
      rows: { k: string; v: string }[];
      noteLabel: string;
      note: string;
      art: string;
    };
  };
  gallery: {
    title: string;
    intro: string;
    before: string;
    after: string;
    hint: string;
    slider: string;
    valueText: string;
    items: { kind: SceneKind; name: string; text: string; altBefore: string; altAfter: string }[];
  };
  reviews: { title: string; note: string; tag: string; items: { quote: string; name: string; place: string }[] };
  pricing: {
    title: string;
    intro: string;
    sample: string;
    per: string;
    popular: string;
    cta: string;
    plans: { name: string; price: number; cadence: string; features: string[]; popular?: boolean }[];
  };
  faq: { title: string; intro: string; items: { q: string; a: string }[] };
  quote: {
    title: string;
    intro: string;
    notice: string;
    name: string;
    phone: string;
    email: string;
    area: string;
    areaPick: string;
    areaOther: string;
    service: string;
    servicePick: string;
    serviceUnsure: string;
    message: string;
    optional: string;
    messageHint: string;
    submit: string;
    thanks: string;
    result: string;
    noscript: string;
    orCall: string;
  };
  footer: {
    contact: string;
    areas: string;
    hours: string;
    hoursText: string;
    closed: string;
    license: string;
    credit: string;
  };
  depthUnit: string;
  jsonLdDescription: string;
}

const en: Content = {
  meta: {
    title: 'Cayo Azul Pool Co. | Pool Cleaning & Repair in Miami (Demo)',
    description:
      'Weekly pool cleaning, chemical balancing, green-to-clean recovery and equipment repair across Miami-Dade. Demo website for a fictional business.',
    ogLocale: 'en_US',
    ogAlt: 'Illustration of a Miami Modern house with palms and a turquoise pool',
  },
  skip: 'Skip to content',
  demoBar: 'Demo website. Cayo Azul is a fictional business.',
  homeLabel: 'Cayo Azul Pool Co., home',
  nav: {
    label: 'Main',
    menu: 'Menu',
    items: [
      { href: '#services', label: 'Services' },
      { href: '#areas', label: 'Areas' },
      { href: '#results', label: 'Results' },
      { href: '#pricing', label: 'Pricing' },
      { href: '#faq', label: 'FAQ' },
    ],
  },
  langLabel: 'Language',
  call: 'Call (305) 555-0147',
  callShort: 'Call',
  quoteCta: 'Get a free quote',
  hero: {
    title: 'Your pool, back to blue.',
    sub: 'Cleaning, chemistry and repairs for backyard pools from Miami Lakes to Cutler Bay. We do the work, you do the cannonball.',
    facts: ['Mon–Sat, 7am–6pm', 'No contracts', 'English y español'],
    art: 'Illustration: a white Miami Modern house with coral details, palm trees and a turquoise pool at sunset',
  },
  services: {
    title: 'What we take care of',
    intro: 'Heat, rain and falling palm fronds are hard on a pool. Here is what we handle so you don’t have to.',
    items: [
      { icon: 'clean', name: 'Weekly cleaning', text: 'We skim, brush, vacuum and empty the baskets, same day each week.' },
      { icon: 'chem', name: 'Chemical balancing', text: 'Chlorine, pH and alkalinity tested and adjusted at every visit. Chemicals included.' },
      { icon: 'recover', name: 'Green-to-clean recovery', text: 'Pool turned into a pond? We clear the algae and tell you why it happened.' },
      { icon: 'repair', name: 'Equipment repair', text: 'Heaters, timers, valves and salt systems. You approve the price before we start.' },
      { icon: 'pump', name: 'Pump & filter service', text: 'Noisy motor, weak flow, dirty cartridge: we clean it, fix it or replace it.' },
      { icon: 'leak', name: 'Leak detection', text: 'Losing water faster than the sun can take it? We find the leak and show you where.' },
    ],
  },
  areas: {
    title: 'Where we work',
    intro: 'Ten neighborhoods, with routes planned so your tech shows up on the same day every week.',
    map: 'Stylized map of Miami-Dade with pins on the ten neighborhoods listed on this page',
    mapNote: 'Stylized map, not for navigation.',
    outside: 'Just outside the map? Call us and ask.',
  },
  why: {
    title: 'You’ll know we were there',
    intro: 'After each visit you get photos and readings on your phone, even if you were at work the whole time.',
    items: [
      { icon: 'camera', name: 'Photo report after every visit', text: 'Pictures of the water, the readings and anything we noticed.' },
      { icon: 'calendar', name: 'Same-week start', text: 'Call Monday and your first cleaning happens by Saturday.' },
      { icon: 'speech', name: 'Bilingual techs', text: 'Ask your questions in English or Spanish and get a straight answer.' },
      { icon: 'open', name: 'No contracts', text: 'Month to month. Pause or cancel with a phone call.' },
      { icon: 'shield', name: 'Licensed & insured', text: 'Sample text — fictional business.' },
    ],
    report: {
      title: 'Visit report',
      tag: 'Sample',
      rows: [
        { k: 'Free chlorine', v: '2.8 ppm' },
        { k: 'pH', v: '7.5' },
        { k: 'Alkalinity', v: '90 ppm' },
        { k: 'Filter pressure', v: '14 psi' },
      ],
      noteLabel: 'Tech’s note',
      note: 'Cleared two palm fronds from the skimmer. Water looks great.',
      art: 'Illustrated photo of a clean turquoise pool',
    },
  },
  gallery: {
    title: 'Before and after',
    intro: 'Drag across each picture to see the change.',
    before: 'Before',
    after: 'After',
    hint: 'Illustrations, not photos of real jobs.',
    slider: 'Compare before and after',
    valueText: '{n}% after',
    items: [
      {
        kind: 'algae',
        name: 'Green to clean',
        text: 'Algae cleared, floor brushed, drain visible again.',
        altBefore: 'a pool full of murky green water with algae patches',
        altAfter: 'the same pool with clear blue water and a visible floor drain',
      },
      {
        kind: 'tile',
        name: 'Waterline tile',
        text: 'Scale and sunscreen line scrubbed off the tile.',
        altBefore: 'waterline tiles covered in white scale and a brown grime line',
        altAfter: 'the same tiles clean and shiny above clear water',
      },
      {
        kind: 'storm',
        name: 'After the storm',
        text: 'Fronds and leaves out, cloudy water clear again.',
        altBefore: 'a backyard pool with cloudy gray water, floating leaves and palm fronds',
        altAfter: 'the same backyard pool, clear and turquoise with a coral float ring',
      },
    ],
  },
  reviews: {
    title: 'What neighbors might say',
    note: 'These reviews are fictional samples written for this demo. They are not from real customers.',
    tag: 'Sample review — fictional',
    items: [
      { quote: 'We came back from vacation to a green swamp. By the weekend my kids were swimming again.', name: 'Marisol T.', place: 'Kendall' },
      { quote: 'The photo report is my favorite part. I know the pH of my pool and I have never touched a test strip.', name: 'Kevin R.', place: 'Pinecrest' },
      { quote: 'They explained the pump problem to my mom in Spanish and to me in English. Same price both times.', name: 'Yadira P.', place: 'Westchester' },
      { quote: 'Another company wanted to replace the whole heater. Cayo Azul changed one part and it works.', name: 'Andre L.', place: 'Palmetto Bay' },
    ],
  },
  pricing: {
    title: 'Monthly plans',
    intro: 'One flat price each month. Chemicals are included in every plan.',
    sample: 'Sample pricing',
    per: '/mo',
    popular: 'Most popular',
    cta: 'Ask about {plan}',
    plans: [
      { name: 'Splash', price: 129, cadence: 'A visit every two weeks', features: ['Skim, brush and vacuum', 'Water test and balancing', 'Photo report after each visit'] },
      { name: 'Cayo Weekly', price: 159, cadence: 'A visit every week', popular: true, features: ['Everything in Splash, weekly', 'Baskets emptied each visit', 'Equipment check each month', 'Same tech, same day'] },
      { name: 'Crystal Care', price: 219, cadence: 'Weekly visits plus equipment care', features: ['Everything in Cayo Weekly', 'Filter cleans included', 'Priority repairs', 'Extra visit after a big storm'] },
    ],
  },
  faq: {
    title: 'Questions we hear a lot',
    intro: 'Don’t see yours? Call and ask.',
    items: [
      { q: 'Do I need to be home for the visit?', a: 'No. We only need access to the yard. If you have a gate code or a dog, tell us once and we’ll note it for your tech.' },
      { q: 'How long does a green pool take to clear?', a: 'Most take three to seven days, depending on how long the algae has been growing and how well the filter works. We give you an estimate after seeing the pool.' },
      { q: 'What happens when it rains?', a: 'We work through normal rain, since rain is when the chemistry needs the most attention. With lightning or a storm warning, we move your visit to the next safe day.' },
      { q: 'Are chemicals included?', a: 'Yes, standard balancing chemicals are part of every plan. Green-to-clean recovery is quoted separately because it uses much more product.' },
      { q: 'Do you work on saltwater pools?', a: 'Yes. We test the salt level, clean the cell and repair most salt systems.' },
      { q: 'How do I cancel?', a: 'Call or email before your next billing date. There is no contract and no cancellation fee.' },
    ],
  },
  quote: {
    title: 'Get your free quote',
    intro: 'Tell us about your pool: where it is, what it needs and how it looks right now.',
    notice: 'Demo form — nothing is sent.',
    name: 'Name',
    phone: 'Phone',
    email: 'Email',
    area: 'Neighborhood',
    areaPick: 'Choose a neighborhood',
    areaOther: 'Somewhere else',
    service: 'Service',
    servicePick: 'Choose a service',
    serviceUnsure: 'Not sure yet',
    message: 'Message',
    optional: '(optional)',
    messageHint: 'Pool size, water color, strange noises…',
    submit: 'Request my quote',
    thanks: 'Thanks, {name}!',
    result: 'Demo only — this form doesn’t send anything. This is a fictional business.',
    noscript: 'This demo form needs JavaScript. Either way, nothing is sent.',
    orCall: 'Prefer to talk?',
  },
  footer: {
    contact: 'Contact',
    areas: 'Service areas',
    hours: 'Hours',
    hoursText: 'Mon–Sat 7am–6pm',
    closed: 'Closed Sunday',
    license: 'Licensed & insured (sample text — fictional business)',
    credit: 'Demo site with fictional business, built by Douglas BuShea',
  },
  depthUnit: 'FT',
  jsonLdDescription: 'Fictional demo business created for a portfolio website. Not a real company; all contact details are sample data.',
};

const es: Content = {
  meta: {
    title: 'Cayo Azul Pool Co. | Limpieza y reparación de piscinas en Miami (Demo)',
    description:
      'Limpieza semanal, balance de químicos, rescate de piscinas verdes y reparación de equipos en Miami-Dade. Sitio de demostración de un negocio ficticio.',
    ogLocale: 'es_US',
    ogAlt: 'Ilustración de una casa estilo Miami Modern con palmas y una piscina turquesa',
  },
  skip: 'Saltar al contenido',
  demoBar: 'Sitio de demostración. Cayo Azul es un negocio ficticio.',
  homeLabel: 'Cayo Azul Pool Co., inicio',
  nav: {
    label: 'Principal',
    menu: 'Menú',
    items: [
      { href: '#services', label: 'Servicios' },
      { href: '#areas', label: 'Zonas' },
      { href: '#results', label: 'Resultados' },
      { href: '#pricing', label: 'Precios' },
      { href: '#faq', label: 'Preguntas' },
    ],
  },
  langLabel: 'Idioma',
  call: 'Llama al (305) 555-0147',
  callShort: 'Llamar',
  quoteCta: 'Pide tu estimado gratis',
  hero: {
    title: 'Tu piscina, azul otra vez.',
    sub: 'Limpieza, químicos y reparaciones para piscinas de casa, desde Miami Lakes hasta Cutler Bay. Nosotros trabajamos y tú te tiras al agua.',
    facts: ['Lun–sáb, 7am–6pm', 'Sin contratos', 'Español and English'],
    art: 'Ilustración: casa blanca estilo Miami Modern con detalles color coral, palmas y una piscina turquesa al atardecer',
  },
  services: {
    title: 'De esto nos encargamos',
    intro: 'El calor, los aguaceros y las pencas que caen castigan cualquier piscina. Esto es lo que resolvemos por ti.',
    items: [
      { icon: 'clean', name: 'Limpieza semanal', text: 'Recogemos hojas, cepillamos, aspiramos y vaciamos las canastas, siempre el mismo día.' },
      { icon: 'chem', name: 'Balance de químicos', text: 'Medimos y ajustamos cloro, pH y alcalinidad en cada visita. Los químicos van incluidos.' },
      { icon: 'recover', name: 'Rescate de piscina verde', text: '¿La piscina parece un pantano? Eliminamos las algas y te explicamos por qué salieron.' },
      { icon: 'repair', name: 'Reparación de equipos', text: 'Calentadores, timers, válvulas y sistemas de sal. Tú apruebas el precio antes de empezar.' },
      { icon: 'pump', name: 'Bombas y filtros', text: 'Motor ruidoso, poca presión o cartucho sucio: lo limpiamos, lo arreglamos o lo cambiamos.' },
      { icon: 'leak', name: 'Detección de fugas', text: '¿Pierdes más agua de la que se lleva el sol? Encontramos la fuga y te enseñamos dónde está.' },
    ],
  },
  areas: {
    title: 'Dónde trabajamos',
    intro: 'Diez zonas, con rutas organizadas para que tu técnico llegue el mismo día todas las semanas.',
    map: 'Mapa estilizado de Miami-Dade con las diez zonas que aparecen en esta página',
    mapNote: 'Mapa estilizado, no sirve para navegar.',
    outside: '¿Vives un poquito más allá? Llámanos y pregunta.',
  },
  why: {
    title: 'Vas a saber que pasamos',
    intro: 'Después de cada visita recibes las fotos y las mediciones en tu teléfono, aunque hayas estado todo el día en el trabajo.',
    items: [
      { icon: 'camera', name: 'Reporte con fotos en cada visita', text: 'Fotos del agua, las mediciones y cualquier detalle que notemos.' },
      { icon: 'calendar', name: 'Empezamos esta misma semana', text: 'Llama el lunes y tu primera limpieza queda hecha antes del domingo.' },
      { icon: 'speech', name: 'Técnicos bilingües', text: 'Pregunta en español o en inglés y te contestamos claro.' },
      { icon: 'open', name: 'Sin contratos', text: 'Pagas mes a mes. Para pausar o cancelar, basta una llamada.' },
      { icon: 'shield', name: 'Con licencia y seguro', text: 'Texto de muestra — negocio ficticio.' },
    ],
    report: {
      title: 'Reporte de visita',
      tag: 'Muestra',
      rows: [
        { k: 'Cloro libre', v: '2.8 ppm' },
        { k: 'pH', v: '7.5' },
        { k: 'Alcalinidad', v: '90 ppm' },
        { k: 'Presión del filtro', v: '14 psi' },
      ],
      noteLabel: 'Nota del técnico',
      note: 'Saqué dos pencas del skimmer. El agua está perfecta.',
      art: 'Foto ilustrada de una piscina turquesa y limpia',
    },
  },
  gallery: {
    title: 'Antes y después',
    intro: 'Desliza sobre cada imagen para ver el cambio.',
    before: 'Antes',
    after: 'Después',
    hint: 'Son ilustraciones, no fotos de trabajos reales.',
    slider: 'Comparar antes y después',
    valueText: '{n}% después',
    items: [
      {
        kind: 'algae',
        name: 'De verde a cristalina',
        text: 'Sin algas, con el fondo cepillado y el desagüe otra vez a la vista.',
        altBefore: 'una piscina de agua verde y turbia con manchas de algas',
        altAfter: 'la misma piscina con agua azul y el desagüe visible en el fondo',
      },
      {
        kind: 'tile',
        name: 'Azulejos de la línea de agua',
        text: 'Quitamos el sarro y la marca de bloqueador solar.',
        altBefore: 'azulejos cubiertos de sarro blanco y una línea de mugre marrón',
        altAfter: 'los mismos azulejos limpios y brillantes sobre agua clara',
      },
      {
        kind: 'storm',
        name: 'Después de la tormenta',
        text: 'Fuera pencas y hojas, y el agua turbia queda clara.',
        altBefore: 'una piscina de patio con agua gris y turbia, hojas y pencas flotando',
        altAfter: 'la misma piscina, clara y turquesa, con un flotador color coral',
      },
    ],
  },
  reviews: {
    title: 'Lo que dirían los vecinos',
    note: 'Estas reseñas son muestras ficticias escritas para esta demostración. No son de clientes reales.',
    tag: 'Reseña de muestra — ficticia',
    items: [
      { quote: 'Regresamos de vacaciones y la piscina era un pantano. Para el fin de semana los niños ya estaban nadando.', name: 'Marisol T.', place: 'Kendall' },
      { quote: 'Lo que más me gusta es el reporte con fotos. Sé el pH de mi piscina y nunca he tocado una tirita de prueba.', name: 'Kevin R.', place: 'Pinecrest' },
      { quote: 'Le explicaron el problema de la bomba a mi mamá en español y a mí en inglés. El precio fue el mismo.', name: 'Yadira P.', place: 'Westchester' },
      { quote: 'Otra compañía quería cambiar el calentador completo. Cayo Azul cambió una pieza y funciona.', name: 'Andre L.', place: 'Palmetto Bay' },
    ],
  },
  pricing: {
    title: 'Planes mensuales',
    intro: 'Un precio fijo al mes. Todos los planes incluyen los químicos.',
    sample: 'Precios de muestra',
    per: '/mes',
    popular: 'El más pedido',
    cta: 'Pregunta por {plan}',
    plans: [
      { name: 'Splash', price: 129, cadence: 'Una visita cada dos semanas', features: ['Recogida de hojas, cepillado y aspirado', 'Prueba y balance del agua', 'Reporte con fotos en cada visita'] },
      { name: 'Cayo Weekly', price: 159, cadence: 'Una visita por semana', popular: true, features: ['Todo lo de Splash, cada semana', 'Canastas vacías en cada visita', 'Revisión mensual de equipos', 'Mismo técnico, mismo día'] },
      { name: 'Crystal Care', price: 219, cadence: 'Visitas semanales y cuidado de equipos', features: ['Todo lo de Cayo Weekly', 'Limpieza de filtros incluida', 'Prioridad en reparaciones', 'Visita extra después de una tormenta fuerte'] },
    ],
  },
  faq: {
    title: 'Lo que más nos preguntan',
    intro: '¿No ves tu pregunta? Llámanos.',
    items: [
      { q: '¿Tengo que estar en casa para la visita?', a: 'No. Solo necesitamos poder entrar al patio. Si hay código en el portón o un perro, avísanos una vez y queda anotado para tu técnico.' },
      { q: '¿Cuánto tarda en aclararse una piscina verde?', a: 'Casi siempre entre tres y siete días, según el tiempo que lleven las algas y cómo esté el filtro. Te damos un estimado después de verla.' },
      { q: '¿Qué pasa si llueve?', a: 'Con lluvia normal trabajamos igual, porque es cuando los químicos necesitan más atención. Si hay rayos o aviso de tormenta, pasamos tu visita al próximo día seguro.' },
      { q: '¿Los químicos están incluidos?', a: 'Sí, los químicos normales de balance vienen en todos los planes. El rescate de una piscina verde se cotiza aparte porque lleva mucho más producto.' },
      { q: '¿Trabajan con piscinas de sal?', a: 'Sí. Medimos el nivel de sal, limpiamos la celda y reparamos la mayoría de los sistemas.' },
      { q: '¿Cómo cancelo?', a: 'Llama o escribe antes de tu próxima fecha de cobro. No hay contrato ni cargo por cancelar.' },
    ],
  },
  quote: {
    title: 'Pide tu estimado gratis',
    intro: 'Cuéntanos de tu piscina: dónde está, qué necesita y cómo se ve ahora mismo.',
    notice: 'Formulario de demostración — no se envía nada.',
    name: 'Nombre',
    phone: 'Teléfono',
    email: 'Correo electrónico',
    area: 'Zona',
    areaPick: 'Elige tu zona',
    areaOther: 'Otra zona',
    service: 'Servicio',
    servicePick: 'Elige un servicio',
    serviceUnsure: 'Todavía no sé',
    message: 'Mensaje',
    optional: '(opcional)',
    messageHint: 'Tamaño, color del agua, ruidos raros…',
    submit: 'Pedir mi estimado',
    thanks: '¡Gracias, {name}!',
    result: 'Solo es una demostración: este formulario no envía nada. Este es un negocio ficticio.',
    noscript: 'Este formulario de demostración necesita JavaScript. De todos modos, no se envía nada.',
    orCall: '¿Prefieres hablar?',
  },
  footer: {
    contact: 'Contacto',
    areas: 'Zonas de servicio',
    hours: 'Horario',
    hoursText: 'Lun–sáb 7am–6pm',
    closed: 'Domingo cerrado',
    license: 'Con licencia y seguro (texto de muestra — negocio ficticio)',
    credit: 'Sitio de demostración con un negocio ficticio, creado por Douglas BuShea',
  },
  depthUnit: 'PIES',
  jsonLdDescription: 'Negocio ficticio creado para un sitio web de portafolio. No es una empresa real; todos los datos de contacto son de muestra.',
};

export const content: Record<Lang, Content> = { en, es };
