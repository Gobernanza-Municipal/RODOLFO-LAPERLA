// Secciones 3 y 4 de la portada (Impacto a la ciudad y Obras en el mapa).

export const HOME_IMPACTO = {
  titulo: 'Impacto a la ciudad',
  subtitulo: 'Obras y servicios de La Perla',
  intro: 'Conoce las obras y los servicios que llegaron a las calles, comercios y espacios públicos de La Perla.',
  destacada: {
    obraId: 1,
    nombre: 'Bulevar La Perla',
    ubicacion: 'Jr. Cahuide, cuadras 9 y 10 · Entre Brasil y Tarata',
    imagen: '/img/home/impacto-bulevar-ilustracion.webp',
    imagenAlt: 'Ilustración del Bulevar La Perla con árboles, bancas y peatones sobre un plano del jirón Cahuide',
    rotulo: 'Ilustración referencial'
  },
  serviciosTitulo: 'Servicios municipales',
  corte: '2023 y primer trimestre de 2024',
  fuente: 'https://cdn.www.gob.pe/uploads/document/file/6496254/5669247-informe-final-1ra-audiencia-publica-mdlp.pdf',
  fuenteLabel: 'Informe final · 1.ª audiencia pública MDLP',
  servicios: [
    {
      id: 'serenazgo',
      icon: 'shield',
      nombre: 'Serenazgo',
      cifras: [
        { valor: 8, unidad: 'camionetas' },
        { valor: 10, unidad: 'motocicletas' },
        { valor: 50, unidad: 'radios' }
      ],
      detalle: '8 camionetas, 10 motocicletas y 50 radios para patrullaje.'
    },
    {
      id: 'videovigilancia',
      icon: 'cctv',
      nombre: 'Videovigilancia',
      cifras: [{ valor: 107, unidad: 'cámaras operativas' }],
      detalle: '107 cámaras operativas tras mantenimiento y recuperación.'
    },
    {
      id: 'limpieza',
      icon: 'trash',
      nombre: 'Limpieza pública',
      cifras: [{ valor: 58, unidad: 'toneladas diarias' }],
      detalle: '58 toneladas diarias de residuos recolectados, sin escombros.'
    },
    {
      id: 'areas-verdes',
      icon: 'trees',
      nombre: 'Áreas verdes',
      cifras: [{ valor: 15000, unidad: 'm² recuperados' }],
      detalle: '15 000 m² recuperados con siembra de césped.'
    },
    {
      id: 'vigilancia-sanitaria',
      icon: 'clipboard',
      nombre: 'Vigilancia sanitaria',
      cifras: [{ valor: 118, unidad: 'acciones' }],
      detalle: '118 acciones de vigilancia y fiscalización, incluidas inspecciones a restaurantes, panaderías y quioscos escolares.'
    },
    {
      id: 'prevencion',
      icon: 'siren',
      nombre: 'Prevención de desastres',
      cifras: [],
      detalle:
        'Capacitaciones en primeros auxilios, lucha contra incendios y manejo de extintores para colegios, mercados, juntas vecinales y brigadas.'
    }
  ]
};

export const HOME_OBRAS = {
  titulo: 'Obras en el mapa',
  subtitulo: 'Ubica las intervenciones realizadas en La Perla.',
  intro: 'Selecciona una obra para ubicar el tramo intervenido y conocer qué se hizo.',
  etiquetaMapa: 'Mapa esquemático',
  rotulo: 'Ilustración referencial',
  imagen: '/img/home/obras-mapa-esquematico.webp',
  imagenAlt: 'Maqueta 3D esquemática de La Perla con el Bulevar La Perla y los jirones Atahualpa y Tacna',
  obras: [
    {
      id: 1,
      nombre: 'Bulevar La Perla',
      resumen: 'Jr. Cahuide, cuadras 9 y 10',
      descripcion: 'Jr. Cahuide, cuadras 9 y 10, entre Brasil y Tarata.',
      datos: ['CUI 2537812'],
      fuente: 'https://www.gob.pe/institucion/munilaperla/normas-legales/6529966-036-2025-mdlp-oga',
      fuenteLabel: 'Resolución 036-2025-MDLP/OGA',
      marcador: { x: 49.3, y: 51.4 }
    },
    {
      id: 2,
      nombre: 'Jr. Atahualpa',
      resumen: 'Cuadras 18 a 25',
      descripcion:
        'Pistas y veredas, cuadras 18 a 25. Inaugurada en junio de 2024 con financiamiento transferido por el Gobierno Regional del Callao.',
      datos: ['Inaugurada en junio de 2024'],
      fuente:
        'https://www.gob.pe/institucion/regioncallao/noticias/971578-inauguracion-de-pistas-y-veredas-en-la-perla-fue-una-fiesta-para-vecinos-y-autoridades',
      fuenteLabel: 'Nota del Gobierno Regional del Callao',
      marcador: { x: 17.2, y: 77.8 }
    },
    {
      id: 3,
      nombre: 'Jr. Tacna',
      resumen: 'Cuadras 2 a 9',
      descripcion: 'Pistas y veredas, cuadras 2 a 9, entre Jr. Castilla y Av. Costanera.',
      datos: ['CUI 2535405', 'Costo liquidado: S/ 1 754 570,07'],
      fuente: 'https://www.gob.pe/institucion/munilaperla/normas-legales/7430905-0589-2024-mdlp-gduypi',
      fuenteLabel: 'Resolución 0589-2024-MDLP/GDUyPI',
      marcador: { x: 75.8, y: 80.8 }
    }
  ]
};
