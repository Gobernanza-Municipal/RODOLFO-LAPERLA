import React, { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { HomeNavbar } from './HomeNavbar.view.jsx';
import { PortadaSection } from './PortadaSection.view.jsx';
import { ConocemeSection } from './ConocemeSection.view.jsx';
import { ImpactoSection } from './ImpactoSection.view.jsx';
import { ObrasMapaSection } from './ObrasMapaSection.view.jsx';
import { MediosSection } from './MediosSection.view.jsx';
import { GaleriaSection } from './GaleriaSection.view.jsx';
import { ContactoSection } from './ContactoSection.view.jsx';
import './home.css';

// Portada según la «Propuesta Final» de Canva (7 secciones).
export function HomePageView({ onNavigate }) {
  const [obraSeleccionada, setObraSeleccionada] = useState(1);

  // «Ver obra en el mapa» → sección 4 con el marcador seleccionado.
  const verObra = useCallback((id) => {
    setObraSeleccionada(id);
    onNavigate('/#obras-mapa');
  }, [onNavigate]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="home-root">
        <HomeNavbar onNavigate={onNavigate} />
        <main id="contenido-principal">
          <PortadaSection onNavigate={onNavigate} />
          <ConocemeSection />
          <ImpactoSection onVerObra={verObra} />
          <ObrasMapaSection selected={obraSeleccionada} onSelect={setObraSeleccionada} />
          <MediosSection />
          <GaleriaSection />
          <ContactoSection />
        </main>
      </div>
    </MotionConfig>
  );
}
