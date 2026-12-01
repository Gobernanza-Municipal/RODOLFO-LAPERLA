export const GALERIA_INTRO =
  'Recorre en imágenes las obras entregadas en La Perla: Parque Héroes del Mar, El Mirador, Complejo Atilio Batiffora, Boulevard Cahuide, Biblioteca, Botica Municipal y Pistas Ayacucho.';

export const GALERIA_ALBUMS = [
  'Todos',
  'Parque Héroes del Mar',
  'El Mirador',
  'Complejo Batiffora',
  'Boulevard Cahuide',
  'Biblioteca Municipal',
  'Botica Municipal',
  'Pistas y Veredas Ayacucho'
];

const mkPhoto = (slug, title, album, location, image, alt, date = 'Gestión 2023–2026', featured = false) => ({
  slug, title, album, date, location, credit: 'Municipalidad Distrital de La Perla', image, alt, featured
});

export const GALERIA_PHOTOS = [
  mkPhoto('parque-heroes-vista-aerea', 'Parque Héroes del Mar renovado (Vista aérea)', 'Parque Héroes del Mar', 'Urb. Leoncio Prado, La Perla', '/img/galeria/parque-heroes-del-mar/parque-heroes-del-mar-14.webp', 'Vista aérea del Parque Héroes del Mar con losa deportiva, pérgolas y áreas verdes', '2024–2026', true),
  mkPhoto('parque-heroes-losa-senderos', 'Losa multideportiva y pérgolas en Héroes del Mar', 'Parque Héroes del Mar', 'Urb. Leoncio Prado, La Perla', '/img/galeria/parque-heroes-del-mar/parque-heroes-del-mar-06.webp', 'Losa deportiva y senderos adoquinados del Parque Héroes del Mar'),
  mkPhoto('parque-heroes-areas-verdes', 'Áreas verdes y recreación familiar en Héroes del Mar', 'Parque Héroes del Mar', 'Urb. Leoncio Prado, La Perla', '/img/galeria/parque-heroes-del-mar/parque-heroes-del-mar-11.webp', 'Espacios recreativos y jardinería renovada en Parque Héroes del Mar'),

  mkPhoto('mirador-panoramica-costanera', 'El Mirador de La Perla frente al Pacífico', 'El Mirador', 'Av. Costanera, La Perla', '/img/galeria/mirador/mirador-06.webp', 'Vista panorámica de El Mirador de La Perla en la Av. Costanera', '2023–2026', true),
  mkPhoto('mirador-malecon-paseo', 'Malecón y paseo peatonal en El Mirador', 'El Mirador', 'Av. Costanera, La Perla', '/img/galeria/mirador/mirador-05.webp', 'Paseo peatonal y mirador costero de tres niveles en La Perla'),
  mkPhoto('mirador-eventos-comunidad', 'Encuentros familiares y culturales en el Malecón', 'El Mirador', 'Av. Costanera, La Perla', '/img/galeria/mirador/mirador-04.webp', 'Actividades comunitarias en el malecón de El Mirador de La Perla'),

  mkPhoto('batiffora-complejo-deportivo', 'Complejo Deportivo Atilio Batiffora', 'Complejo Batiffora', 'Sector 3, La Perla', '/img/galeria/complejo-batiffora/complejo-batiffora-01.webp', 'Instalaciones deportivas renovadas del Complejo Atilio Batiffora'),
  mkPhoto('batiffora-campos-juventud', 'Jornadas deportivas en Atilio Batiffora', 'Complejo Batiffora', 'Sector 3, La Perla', '/img/galeria/complejo-batiffora/complejo-batiffora-05.webp', 'Deportistas y jóvenes disfrutando del Complejo Atilio Batiffora'),
  mkPhoto('batiffora-canchas-iluminadas', 'Infraestructura deportiva moderna en Batiffora', 'Complejo Batiffora', 'Sector 3, La Perla', '/img/galeria/complejo-batiffora/complejo-batiffora-11.webp', 'Campos deportivos modernos en el Complejo Atilio Batiffora'),

  mkPhoto('boulevard-cahuide-paseo', 'Boulevard Cahuide — Paseo urbano renovado', 'Boulevard Cahuide', 'Jr. Cahuide, La Perla', '/img/galeria/boulevard-cahuide/boulevard-cahuide-04.webp', 'Paseo peatonal del Boulevard Cahuide con bolardos y señalización'),
  mkPhoto('boulevard-cahuide-comercios', 'Entorno comercial y peatonal en Boulevard Cahuide', 'Boulevard Cahuide', 'Jr. Cahuide, La Perla', '/img/galeria/boulevard-cahuide/boulevard-cahuide-05.webp', 'Paseo urbano Boulevard Cahuide con áreas ordenadas para vecinos y comercios'),

  mkPhoto('biblioteca-municipal-salas', 'Biblioteca Municipal de La Perla', 'Biblioteca Municipal', 'La Perla, Callao', '/img/galeria/biblioteca-municipal/biblioteca-municipal-02.webp', 'Salas de lectura modernas en la Biblioteca Municipal de La Perla'),
  mkPhoto('biblioteca-municipal-estudiantes', 'Espacios de estudio y fomento a la lectura', 'Biblioteca Municipal', 'La Perla, Callao', '/img/galeria/biblioteca-municipal/biblioteca-municipal-05.webp', 'Estudiantes y vecinos utilizando la Biblioteca Municipal de La Perla'),

  mkPhoto('botica-municipal-atencion', 'Botica Municipal al servicio del vecino', 'Botica Municipal', 'La Perla, Callao', '/img/galeria/botica-municipal/botica-municipal-01.webp', 'Atención farmacéutica accesible en la Botica Municipal de La Perla'),
  mkPhoto('botica-municipal-medicamentos', 'Medicamentos accesibles para las familias perleñas', 'Botica Municipal', 'La Perla, Callao', '/img/galeria/botica-municipal/botica-municipal-05.webp', 'Módulo de dispensación de la Botica Municipal de La Perla'),

  mkPhoto('pistas-ayacucho-pavimentacion', 'Pistas y Veredas en Calle Ayacucho', 'Pistas y Veredas Ayacucho', 'Eje Ayacucho, La Perla', '/img/galeria/pistas-ayacucho/pistas-ayacucho-01.webp', 'Nuevas pistas asfaltadas y veredas accesibles en Ayacucho, La Perla'),
  mkPhoto('pistas-ayacucho-transitabilidad', 'Señalización y veredas renovadas en Ayacucho', 'Pistas y Veredas Ayacucho', 'Eje Ayacucho, La Perla', '/img/galeria/pistas-ayacucho/pistas-ayacucho-03.webp', 'Obra de transitabilidad vehicular y peatonal en pistas y veredas Ayacucho')
];

export const galeriaDistrital = GALERIA_PHOTOS.slice(0, 3).map((p, i) => ({
  id: `gal-${i + 1}`,
  titulo: p.title,
  categoria: p.album,
  imagen: p.image,
  alt: p.alt
}));
