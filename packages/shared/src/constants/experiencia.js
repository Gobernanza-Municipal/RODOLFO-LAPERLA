export const MANIFESTO_TEXT =
  'En La Perla gobernamos en la calle y frente al mar: recuperamos la Costanera con El Mirador de tres niveles, abrimos la primera Veterinaria Municipal, iluminamos nuestros parques y defendemos la seguridad de cada familia chalaca las 24 horas.';

export const COMPARADOR_OBRAS = [
  {
    id: 'cmp-parque-heroes',
    obraId: 9,
    nombre: 'Parque Héroes del Mar',
    lugar: 'Sector 1 · Urb. Leoncio Prado (Entorno Tanque Sedapal)',
    fuenteUrl: 'https://www.gob.pe/munilaperla',
    antes: {
      titulo: 'Terreno de tierra y áreas verdes deterioradas',
      detalle: 'Parque sin losa multideportiva renovada, con espacios de tierra expuesta, veredas desgastadas y baja iluminación nocturna.',
      foto: '/img/comparador/parque-heroes-antes.webp',
      bg: ['#1E293B', '#0F172A']
    },
    ahora: {
      titulo: 'Parque renovado con losa multideportiva, pérgolas y áreas verdes',
      detalle: 'Recuperación integral en Urb. Leoncio Prado: losa deportiva moderna cercada, pérgolas, senderos adoquinados, luminarias LED y áreas verdes.',
      foto: '/img/comparador/parque-heroes-despues.webp'
    },
    datos: [
      ['Ubicación', 'Urb. Leoncio Prado'],
      ['Equipamiento', 'Losa + Pérgolas + Juegos'],
      ['Iluminación', '100% Luminarias LED'],
      ['Estado', 'Obra Entregada 2024']
    ]
  },
  {
    id: 'cmp-mirador',
    obraId: 1,
    nombre: 'El Mirador de La Perla',
    lugar: 'Sector 1 · Av. Costanera frente al Océano Pacífico',
    fuenteUrl: 'https://www.gob.pe/munilaperla',
    antes: {
      titulo: 'Talud costero sin equipamiento ni vigilancia',
      detalle: 'Sector desprotegido del borde marino sin iluminación ornamental, sin áreas deportivas ni presencia permanente de Serenazgo.',
      foto: '/img/laperla-costanera-antes-real.jpg',
      bg: ['#1E293B', '#0F172A']
    },
    ahora: {
      titulo: 'Complejo costero de 3 niveles, skatepark y serenazgo',
      detalle: 'Malecón iluminado con anfiteatro cultural, juegos infantiles, skatepark y módulo táctico de videovigilancia 24/7.',
      foto: '/img/galeria/mirador/mirador-06.webp'
    },
    datos: [
      ['Infraestructura', '3 Niveles Costeros'],
      ['Seguridad', 'Módulo Serenazgo 24/7'],
      ['Equipamiento', 'Skatepark + Zona Cultural'],
      ['Ubicación', 'Av. Costanera, La Perla']
    ]
  },
  {
    id: 'cmp-batifora',
    obraId: 4,
    nombre: 'Complejo Atilio Batiffora',
    lugar: 'Sector 3 · Urb. Benjamín Doig y Zona Residencial',
    fuenteUrl: 'https://www.gob.pe/munilaperla',
    antes: {
      titulo: 'Canchas desgastadas y baja iluminación nocturna',
      detalle: 'Espacios deportivos y recreativos con desgaste de pavimento, mobiliario antiguo y puntos oscuros durante la noche.',
      bg: ['#1E293B', '#334155']
    },
    ahora: {
      titulo: 'Complejo deportivo renovado, áreas verdes y luces LED',
      detalle: 'Renovación integral del complejo deportivo Atilio Batiffora con campos deportivos, veredas accesibles e iluminación nocturna.',
      foto: '/img/galeria/complejo-batiffora/complejo-batiffora-01.webp'
    },
    datos: [
      ['Iluminación', '100% Luminarias LED'],
      ['Deporte', 'Complejo Multidisciplinario'],
      ['Entorno', 'Áreas Verdes Recuperadas'],
      ['Beneficiarios', 'Familias y Jóvenes']
    ]
  }
];

export const LEGADO_STACK_OBRAS = [
  {
    num: '01', cat: 'Obra Emblemática Costera · Av. Costanera', titulo: 'El Mirador de La Perla: 3 Niveles frente al Pacífico',
    resumen: 'Recuperación integral del frente marino de La Perla con tres niveles arquitectónicos, malecón peatonal, skatepark para la juventud, zona cultural y módulo de videovigilancia de Serenazgo.',
    foto: '/img/hero-mirador-laperla.jpg', metricas: ['3 niveles frente al mar', 'Skatepark + Zona Cultural', 'Videovigilancia 24/7'], targetHref: '#territorio'
  },
  {
    num: '02', cat: 'Salud Pública y Bienestar Animal · 2024–2026', titulo: 'Primera Veterinaria Municipal de La Perla',
    resumen: 'Hito social de la gestión del alcalde Rodolfo Adrianzén: implementación del primer centro veterinario municipal con consultas accesibles, control sanitario y campañas descentralizadas.',
    foto: '/img/veterinaria-laperla.jpg', metricas: ['1.ª Veterinaria Municipal', 'Campañas en 4 sectores', 'Tenencia responsable'], targetHref: '#impacto'
  },
  {
    num: '03', cat: 'Urbanismo, Parques y Transitabilidad · 2023–2026', titulo: 'Renovación del Parque Batifora, Pistas y Veredas',
    resumen: 'Intervención en parques zonales y arterias residenciales con pavimentación, veredas accesibles, iluminación LED de alta potencia y recuperación del ornato público.',
    foto: '/img/parque-batifora-laperla.jpg', metricas: ['Parque Batifora renovado', 'Iluminación LED preventiva', 'Pistas y veredas'], targetHref: '#territorio'
  },
  {
    num: '04', cat: 'Reactivación Económica y Cultura · La Perla', titulo: 'Festivales La Perla del Sabor y Feria Internacional del Libro',
    resumen: 'Promoción del emprendimiento gastronómico chalaco, ferias familiares en plazas públicas y fomento de la lectura y educación sostenible en articulación académica.',
    foto: '/img/hero-mirador-laperla.jpg', metricas: ['La Perla del Sabor', 'Feria Internacional del Libro', 'Exposición sostenible UNI'], targetHref: '#medios'
  }
];

export const SERVICIOS_CHART_YEARS = ['2023', '2024', '2025', '2026'];

export const SERVICIOS_CHART_SERIES = {
  seguridad: { tab: 'Serenazgo y Operativos', titulo: 'Operativos y Patrullajes Integrados en La Perla', sub: 'Intervenciones preventivas anuales de Serenazgo 24/7 (908 863 164) y PNP en los 4 sectores', unit: 'operativos', max: 1600, vals: [820, 1140, 1390, 1520] },
  bienestar: { tab: 'Veterinaria y Salud', titulo: 'Atenciones en Veterinaria Municipal y Campañas de Salud', sub: 'Consultas, vacunaciones, desparasitaciones y jornadas médicas vecinales', unit: 'atenciones', max: 12000, vals: [3200, 6800, 9400, 11200] },
  espacios: { tab: 'Espacios y Vías (m²)', titulo: 'Áreas Públicas, Parques y Veredas Recuperadas', sub: 'Metros cuadrados intervenidos en El Mirador, Parque Batifora y vías urbanas', unit: 'm²', max: 45000, vals: [14500, 26000, 35800, 42500] }
};

export const INFOGRAFIAS_ITEMS = [
  { id: 'info-mirador', categoria: 'INFRAESTRUCTURA COSTERA', titulo: 'El Mirador de La Perla: 3 Niveles de Deporte, Cultura y Seguridad', resumen: 'Infografía técnica de la obra emblemática en la Av. Costanera: malecón peatonal, skatepark, juegos infantiles y módulo de Serenazgo.', imagen: '/img/hero-mirador-laperla.jpg', datosClave: ['3 pisos frente al mar', 'Módulo de videovigilancia', 'Skatepark e iluminación LED', 'Acceso libre familiar'] },
  { id: 'info-veterinaria', categoria: 'BIENESTAR ANIMAL Y SALUD', titulo: 'Ruta de Atención de la 1.ª Veterinaria Municipal de La Perla', resumen: 'Conoce los servicios de consulta, vacunación, control sanitario y campañas móviles en los 4 sectores del distrito.', imagen: '/img/veterinaria-laperla.jpg', datosClave: ['Consultorio municipal propio', 'Campañas antirrábicas', 'Desparasitación accesible', 'Tenencia responsable'] },
  { id: 'info-seguridad', categoria: 'SEGURIDAD Y CANALES 24/7', titulo: 'Red de Serenazgo 24/7 y Atención Digital Aló Rentas', resumen: 'Canales directos de emergencia (908 863 164), orientación tributaria por WhatsApp (908 863 190) y cobertura por cuadrantes.', imagen: '/img/parque-batifora-laperla.jpg', datosClave: ['Serenazgo 24/7: 908 863 164', 'Aló Rentas: 908 863 190', 'Mesa de partes: tramite@munilaperla.gob.pe', 'Patrullaje en 4 sectores'] }
];
