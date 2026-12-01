export const TERRITORIO_INTRO =
  'Recorre los 4 sectores territoriales del distrito de La Perla y conoce las intervenciones en seguridad, obras costeras, parques y servicios sociales entre 2023 y 2026.';

export const TERRITORIO_SEASONS = ['2023', '2024', '2025', '2026'];

export const LA_PERLA_CENTER = [-12.0712, -77.1185];

export { LA_PERLA_DISTRICT_BOUNDARY } from './perimetro.js';

export const TERRITORIO_POINTS = [
  {
    id: 'costanera',
    sectorCode: 'S1',
    label: 'Costanera y Mirador',
    sector: 'Sector 1 · Frente Marino y Av. Costanera',
    coords: [-12.0758, -77.1155],
    color: '#F5B800',
    image: '/img/hero-mirador-laperla.jpg',
    alt: 'El Mirador de La Perla en la Av. Costanera frente al Océano Pacífico',
    polygon: [
      [-12.0711, -77.1312],
      [-12.0758, -77.1205],
      [-12.0801, -77.1116],
      [-12.0748, -77.1088],
      [-12.0702, -77.1265]
    ],
    seasons: {
      '2023': { title: 'Inauguración de El Mirador de La Perla', team: 'Obras y Serenazgo MDLP', beneficiaries: 'Familias y visitantes del litoral', detail: 'Apertura de la infraestructura de 3 pisos en la Av. Costanera con malecón, juegos para niños, skatepark y módulo de videovigilancia.', badge: 'Obra emblemática 2023' },
      '2024': { title: 'Circuito cultural y deportivo costero', team: 'Cultura, Deporte y Serenazgo', beneficiaries: 'Jóvenes y deportistas chalacos', detail: 'Activación permanente del skatepark, anfiteatro cultural y patrullaje preventivo en todo el corredor de la Av. Costanera.', badge: 'Litoral seguro 2024' },
      '2025': { title: 'Mantenimiento e iluminación costera', team: 'Servicios a la Ciudad MDLP', beneficiaries: 'Vecinos de la franja costera', detail: 'Refuerzo de luminarias anticorrosivas, limpieza de taludes y vigilancia con cámaras conectadas a la central.', badge: 'Operativo Costanera 2025' },
      '2026': { title: 'Consolidación turística del malecón', team: 'Gestión Municipal La Perla', beneficiaries: 'Más de 62 mil vecinos perleños', detail: 'Corredor turístico, gastronómico y recreativo consolidado frente al mar del Callao.', badge: 'Hito 2023–2026' }
    }
  },
  {
    id: 'perla-baja',
    sectorCode: 'S2',
    label: 'La Perla Baja',
    sector: 'Sector 2 · Plaza Principal, Veterinaria y Eje Cultural',
    coords: [-12.0695, -77.1235],
    color: '#38BDF8',
    image: '/img/veterinaria-laperla.jpg',
    alt: 'Atención en la primera Veterinaria Municipal de La Perla',
    polygon: [
      [-12.0678, -77.1329],
      [-12.0706, -77.1326],
      [-12.0726, -77.1185],
      [-12.0656, -77.1185]
    ],
    seasons: {
      '2023': { title: 'Reordenamiento y campañas de salud', team: 'Desarrollo Humano y Fiscalización', beneficiaries: 'Familias de La Perla Baja', detail: 'Jornadas médicas gratuitas, limpieza de avenidas principales y empadronamiento social.', badge: 'Gestión 2023' },
      '2024': { title: 'Primera Veterinaria Municipal de La Perla', team: 'Salud Pública y Bienestar Animal', beneficiaries: 'Hogares con mascotas en el distrito', detail: 'Implementación y apertura de la primera clínica veterinaria municipal con atención accesible y campañas antirrábicas.', badge: '1.ª Veterinaria 2024' },
      '2025': { title: 'Ferias La Perla del Sabor y Feria del Libro', team: 'Desarrollo Económico y Educación', beneficiaries: 'Emprendedores y escolares', detail: 'Festivales gastronómicos y culturales para dinamizar la economía familiar en espacios públicos seguros.', badge: 'Cultura y Sabor 2025' },
      '2026': { title: 'Red integral de servicios al vecino', team: 'Municipalidad de La Perla', beneficiaries: 'Comunidad de La Perla Baja', detail: 'Atención continua en salud, cultura, bienestar animal y seguridad vecinal.', badge: 'Servicios 2026' }
    }
  },
  {
    id: 'benjamin-doig',
    sectorCode: 'S3',
    label: 'Benjamín Doig y Batifora',
    sector: 'Sector 3 · Palacio Municipal, Parque Batifora y Urb. Doig',
    coords: [-12.0672, -77.1115],
    color: '#22C55E',
    image: '/img/parque-batifora-laperla.jpg',
    alt: 'Renovación del Parque Batifora y áreas verdes en La Perla',
    polygon: [
      [-12.0726, -77.1185],
      [-12.0742, -77.1060],
      [-12.0662, -77.1041],
      [-12.0642, -77.1128],
      [-12.0656, -77.1185]
    ],
    seasons: {
      '2023': { title: 'Modernización de atención municipal', team: 'Palacio Municipal (Juan José Pardo 598)', beneficiaries: 'Contribuyentes y vecinos', detail: 'Activación del canal WhatsApp Aló Rentas (908 863 190) y mesa de partes virtual tramite@munilaperla.gob.pe.', badge: 'Muni más cerca 2023' },
      '2024': { title: 'Mejoramiento de Parque Batifora', team: 'Parques, Jardines y Obras', beneficiaries: 'Familias del sector este', detail: 'Recuperación integral de áreas verdes, veredas peatonales, juegos infantiles e iluminación LED.', badge: 'Parques vivos 2024' },
      '2025': { title: 'Rehabilitación de pistas y veredas', team: 'Desarrollo Urbano MDLP', beneficiaries: 'Conductores y peatones', detail: 'Trabajos de pavimentación, señalización horizontal y rampas accesibles en calles residenciales.', badge: 'Vías renovadas 2025' },
      '2026': { title: 'Entorno residencial ordenado', team: 'Servicios Comunales y Serenazgo', beneficiaries: 'Urb. Benjamín Doig y alrededores', detail: 'Sostenibilidad de parques zonales y patrullaje motorizado permanente.', badge: 'Sector modelo 2026' }
    }
  },
  {
    id: 'perla-alta',
    sectorCode: 'S4',
    label: 'La Perla Alta',
    sector: 'Sector 4 · Eje Av. Venezuela, Serenazgo y Programas Sociales',
    coords: [-12.0662, -77.1178],
    color: '#EF4444',
    image: '/img/parque-batifora-laperla.jpg',
    alt: 'Patrullaje y mejoramiento urbano en La Perla Alta',
    polygon: [
      [-12.0656, -77.1185],
      [-12.0642, -77.1128],
      [-12.0632, -77.1047],
      [-12.0662, -77.1041],
      [-12.0672, -77.1155]
    ],
    seasons: {
      '2023': { title: 'Refuerzo de Serenazgo 24/7', team: 'Seguridad Ciudadana y PNP', beneficiaries: 'Vecinos de La Perla Alta', detail: 'Operativos conjuntos contra la delincuencia y línea de emergencia directa 908 863 164.', badge: 'Seguridad 24/7' },
      '2024': { title: 'Programas CIAM y OMAPED', team: 'Inclusión Social MDLP', beneficiaries: 'Adultos mayores y personas con discapacidad', detail: 'Talleres descentralizados, asistencia social y campañas médicas gratuitas.', badge: 'Inclusión 2024' },
      '2025': { title: 'Ordenamiento vial en ejes comerciales', team: 'Transporte y Fiscalización', beneficiaries: 'Comerciantes y vecinos', detail: 'Recuperación de espacios públicos, limpieza mecanizada y control en los ejes de Av. Santa Rosa y Av. Venezuela.', badge: 'Orden urbano 2025' },
      '2026': { title: 'Juntas vecinales articuladas', team: 'Participación Vecinal y Alcaldía', beneficiaries: 'Barrios de La Perla Alta', detail: 'Trabajo coordinado con dirigentes vecinales para vigilancia preventiva y mantenimiento barrial.', badge: 'Comunidad unida 2026' }
    }
  }
];

export const PREVENCION_CARDS = [
  {
    slug: 'central-emergencias-serenazgo',
    subtitle: 'ATENCIÓN INMEDIATA 24/7',
    title: 'Central de Serenazgo y Emergencias: 908 863 164',
    description: 'Línea operativa las 24 horas para reportar incidencias de seguridad ciudadana, emergencias médicas o apoyo vecinal en los 4 sectores de La Perla.',
    actionLabel: 'Escribir a Aló Rentas / Consultas (908 863 190)',
    actionHref: 'https://wa.me/51908863190',
    external: true
  },
  {
    slug: 'mesa-partes-transparencia',
    subtitle: 'GOBIERNO DIGITAL Y ABIERTO',
    title: 'Portal Institucional y Transparencia Gob.pe',
    description: 'Accede a trámites en línea, ordenanzas, directorio de funcionarios y rendición de cuentas oficial de la Municipalidad Distrital de La Perla.',
    actionLabel: 'Visitar munilaperla.gob.pe',
    actionHref: 'https://munilaperla.gob.pe/',
    external: true
  }
];
