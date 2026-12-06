// Contenido de la portada según la «Propuesta Final» de Canva
// (Pauta para el programador | Legado de La Perla 2023–2026).

export const HOME_NAV = [
  { id: 'conoceme', label: 'Conóceme' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'obras-mapa', label: 'Mapa de obras' },
  { id: 'medios', label: 'Medios' },
  { id: 'galeria', label: 'Galería' },
  { id: 'contacto', label: 'Contacto' }
];

export const HOME_PORTADA = {
  marca: 'LA PERLA 2023–2026',
  eyebrow: 'RODOLFO ADRIANZÉN',
  tituloLinea1: 'Así cambió',
  tituloLinea2: 'La Perla',
  bajada: [
    'De la central de vigilancia a las obras de tu barrio.',
    'Recorre la gestión municipal de Rodolfo Adrianzén.'
  ],
  cta: 'Explora el legado',
  imagen: '/img/home/hero-rodolfo-central.webp',
  imagenAlt: 'Rodolfo Adrianzén con el pulgar arriba y una radio en la mano, en la central de videovigilancia de La Perla'
};

export const HOME_CONOCEME = {
  titulo: 'Conóceme',
  subtitulo: 'Soy Rodolfo Adrianzén',
  texto:
    'Soy bachiller en Ingeniería Mecánica por la Universidad Nacional del Callao. En enero de 2023 asumí la alcaldía de La Perla. Aquí te comparto el trabajo que hicimos en seguridad, servicios y obras para el distrito.',
  cta: 'Leer historia completa',
  fichaOficial: 'https://www.gob.pe/institucion/munilaperla/funcionarios/79970-rodolfo-mariano-adrianzen-castaneda',
  imagen: '/img/home/conoceme-rodolfo-discurso.webp',
  imagenAlt: 'Rodolfo Adrianzén da un discurso con micrófono desde un podio, con la medalla de alcalde'
};

export const HOME_MEDIOS = {
  titulo: 'Entrevistas y medios',
  intro: 'Recorre los hitos de La Perla a través de entrevistas y notas sobre la gestión municipal.',
  imagen: '/img/home/medios-entrevista-archivo.webp',
  imagenAlt: 'Rodolfo Adrianzén habla ante un micrófono en una mesa de trabajo',
  pie: 'Imagen de archivo',
  items: [
    {
      id: 'perla-del-sabor',
      tipo: 'Entrevista en video',
      icon: 'video',
      titulo: 'La Perla del Sabor',
      medio: 'Premium Perú TV',
      fecha: '14 feb. 2023',
      cta: 'Ver entrevista',
      href: 'https://www.youtube.com/watch?v=PX8jakZ99x4'
    },
    {
      id: 'atahualpa',
      tipo: 'Nota institucional',
      icon: 'note',
      titulo: 'Pistas y veredas del jirón Atahualpa',
      medio: 'Gobierno Regional del Callao',
      fecha: '13 jun. 2024',
      cta: 'Leer nota',
      href:
        'https://www.gob.pe/institucion/regioncallao/noticias/971578-inauguracion-de-pistas-y-veredas-en-la-perla-fue-una-fiesta-para-vecinos-y-autoridades'
    }
  ]
};

export const HOME_GALERIA = {
  eyebrow: 'Galería',
  tituloLinea1: 'Rodolfo',
  tituloLinea2: 'en acción',
  intro: 'Una mirada en imágenes a las obras, los servicios y los encuentros de la gestión municipal.',
  cta: 'Ver galería',
  imagen: '/img/home/galeria-rodolfo-saluda.webp',
  imagenAlt: 'Rodolfo Adrianzén saluda con la mano levantada durante un acto público',
  pie: 'Rodolfo Adrianzén saluda durante un acto público.',
  filtros: [
    { id: 'obras', label: 'Obras', icon: 'hardhat' },
    { id: 'servicios', label: 'Servicios', icon: 'cog' },
    { id: 'prevencion', label: 'Prevención', icon: 'shieldcheck' },
    { id: 'encuentros', label: 'Encuentros con vecinos', icon: 'users' }
  ],
  // Álbum → filtro. Las fotos salen de GALERIA_PHOTOS.
  albumFiltro: {
    'Parque Héroes del Mar': 'obras',
    'Boulevard Cahuide': 'obras',
    'Pistas y Veredas Ayacucho': 'obras',
    'Complejo Batiffora': 'obras',
    'Biblioteca Municipal': 'servicios',
    'Botica Municipal': 'servicios',
    'El Mirador': 'encuentros'
  }
};

export const HOME_CONTACTO = {
  tituloLinea1: 'Sigamos en',
  tituloLinea2: 'contacto',
  intro: 'Deja tu celular para recibir una invitación al grupo de WhatsApp de Rodolfo Adrianzén.',
  cta: 'Solicitar invitación',
  avisoPrivacidad:
    'Usaremos tu celular, y tu correo si lo dejas, solo para enviarte la invitación al grupo de WhatsApp de Rodolfo Adrianzén. No compartimos tus datos con terceros. Puedes pedir que los eliminemos en cualquier momento (Ley N.° 29733).',
  confirmacion: 'Recibimos tu solicitud. Te enviaremos la invitación por WhatsApp al número que registraste.',
  imagen: '/img/home/contacto-rodolfo-vecina.webp',
  imagenAlt: 'Rodolfo Adrianzén se toma una selfi abrazado a una vecina de La Perla'
};
