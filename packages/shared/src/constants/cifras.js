export const CIFRAS_INTRO =
  'Conoce el impacto real de los servicios y obras ejecutadas en La Perla entre 2023 y 2026 bajo la gestión del alcalde Rodolfo Adrianzén.';

export const CIFRAS_TIMELINE = [
  {
    slug: 'hito-2023-mirador-costanera',
    year: '2023',
    icon: 'umbrella',
    title: 'El Mirador de La Perla',
    subtitle: 'Recuperación histórica de la Av. Costanera',
    highlight: false,
    metrics: [
      { value: '3 niveles', label: 'Complejo costero frente al mar', unit: 'Malecón, skatepark y serenazgo', period: 'Año 2023', source: 'Municipalidad Distrital de La Perla' }
    ]
  },
  {
    slug: 'hito-2024-veterinaria-municipal',
    year: '2024',
    icon: 'medical',
    title: '1.ª Veterinaria Municipal y Foros UNI',
    subtitle: 'Bienestar animal y planificación urbana sostenible',
    highlight: true,
    metrics: [
      { value: '1.ª Clínica', label: 'Veterinaria Municipal de La Perla', unit: 'Consultas y campañas accesibles', period: 'Año 2024', source: 'Gerencia de Salud y Bienestar MDLP' },
      { value: '4 sectores', label: 'Cobertura territorial integrada', unit: 'Parques, vías y vigilancia', period: '2024–2026', source: 'Plan de Desarrollo Distrital' }
    ],
    mobilityNote: {
      title: 'Exposición en la UNI',
      detail: 'Presentación de estrategias de desarrollo sostenible y recuperación urbana para el Callao.'
    }
  },
  {
    slug: 'hito-2025-cultura-parques',
    year: '2025',
    icon: 'bus',
    title: 'Parques, Vías y Reactivación Cultural',
    subtitle: 'Parque Batifora, La Perla del Sabor y Feria del Libro',
    highlight: false,
    metrics: [
      { value: '+62,000 vecinos', label: 'Beneficiados con espacios renovados', unit: 'Población distrital alcanzada', period: 'Año 2025', source: 'MDLP · Obras y Cultura' }
    ]
  },
  {
    slug: 'hito-2026-seguridad-cercania',
    year: '2026',
    icon: 'lifebuoy',
    title: 'Seguridad 24/7 y Atención Digital',
    subtitle: 'Serenazgo alerta y canales directos al vecino',
    highlight: false,
    metrics: [
      { value: '24 horas', label: 'Central de Serenazgo 908 863 164', unit: 'Patrullaje y videovigilancia', period: 'Periodo 2023–2026', source: 'Seguridad Ciudadana La Perla' }
    ]
  }
];

export const CIFRAS_RESUMEN = [
  { value: '6 hitos', label: 'Obras y servicios estratégicos georreferenciados' },
  { value: '24/7', label: 'Central de Serenazgo y Emergencias (908 863 164)' },
  { value: '4 sectores', label: 'Intervención urbana desde Costanera hasta La Perla Alta' }
];

export const cifrasGestion = CIFRAS_RESUMEN.map((item, idx) => ({
  id: `cifra-${idx + 1}`,
  valor: item.value,
  etiqueta: item.label,
  detalle: CIFRAS_INTRO
}));
