import React from 'react';
import { PageHeroView } from '../components/PageHero.view.jsx';
import { OceanWaveDivider } from '../components/OceanWaveDivider.view.jsx';
import { ServiciosChartView } from '../features/estadisticas/index.js';
import { SectoresDiagramaView } from '../features/estadisticas/SectoresDiagrama.view.jsx';
import { InfografiasView } from '../features/infografias/index.js';
import { CifrasView } from '../features/cifras/index.js';

export function InfografiasPageView({ onNavigate }) {
  return (
    <>
      <PageHeroView
        eyebrow="Infografías, Diagramas y Estadísticas"
        title="Resultados en imágenes y datos"
        description="Una mirada visual y cuantitativa a los avances anuales 2023–2026, diagramas de cobertura por sector territorial, láminas ampliables y línea de tiempo en La Perla."
        image="/img/veterinaria-laperla.jpg"
        onNavigate={onNavigate}
      />
      <ServiciosChartView />
      <OceanWaveDivider topColor="#FFFFFF" bottomColor="#04213C" />
      <SectoresDiagramaView />
      <OceanWaveDivider topColor="#04213C" bottomColor="#EEF4FA" />
      <InfografiasView />
      <CifrasView />
    </>
  );
}
