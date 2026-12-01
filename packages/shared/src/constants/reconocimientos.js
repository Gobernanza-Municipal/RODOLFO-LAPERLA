export const RECONOCIMIENTOS_INTRO =
  'Detrás de cada hito institucional hay una gestión enfocada en devolver la seguridad, el orden urbano y el orgullo de vivir en La Perla.';

export const RECONOCIMIENTOS_LIST = [
  {
    slug: 'recuperacion-litoral-mirador-2023',
    year: '2023',
    title: '2023 · Recuperación del Litoral: El Mirador de La Perla',
    entity: 'Municipalidad Distrital de La Perla · Av. Costanera',
    achievement: 'Obra emblemática de 3 niveles frente al Océano Pacífico',
    howObtained:
      'Transformando una zona antes desprotegida de la Av. Costanera en un gran complejo familiar con malecón, skatepark, juegos infantiles, anfiteatro cultural y módulo permanente de videovigilancia.',
    defaultOpen: false
  },
  {
    slug: 'primera-veterinaria-y-foros-uni-2024',
    year: '2024',
    title: '2024 · 1.ª Veterinaria Municipal y Desarrollo Sostenible (UNI)',
    entity: 'Gestión Rodolfo Adrianzén · Universidad Nacional de Ingeniería',
    achievement: 'Inauguración del primer servicio veterinario municipal y participación académica',
    howObtained:
      'Implementando atención veterinaria solidaria para las mascotas perleñas y exponiendo en la UNI los lineamientos de planificación urbana y recuperación de espacios públicos del Callao.',
    defaultOpen: true
  },
  {
    slug: 'transparencia-cultura-seguridad-2025-2026',
    year: '2025–2026',
    title: '2025–2026 · Transparencia Gob.pe, Cultura y Defensa Vecinal',
    entity: 'Plataforma Gob.pe · Juntas Vecinales de La Perla',
    achievement: 'Gobierno abierto, Feria Internacional del Libro y postura frontal contra el delito',
    howObtained:
      'Manteniendo el Portal de Transparencia Estándar actualizado, organizando los festivales La Perla del Sabor y exigiendo operativos policiales firmes en defensa de la tranquilidad del distrito.',
    defaultOpen: false
  }
];

export const reconocimientosGestion = RECONOCIMIENTOS_LIST.map((r) => ({
  id: r.slug,
  titulo: r.title,
  entidad: r.entity,
  anio: r.year,
  detalle: r.howObtained
}));
