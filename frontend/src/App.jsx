import React from 'react';
import { useScrollProgress } from './core/hooks/useScrollProgress.hook.js';
import { useMotionFX } from './core/hooks/useMotionFX.hook.js';
import { useRouter } from './core/hooks/useRouter.hook.js';
import { PreloaderView } from './components/Preloader.view.jsx';
import { NavbarView } from './components/Navbar.view.jsx';
import { OceanWaveDivider } from './components/OceanWaveDivider.view.jsx';
import { ScrollManifestoView } from './components/ScrollManifesto.view.jsx';
import { BackToTopView } from './components/BackToTop.view.jsx';
import { CookieBannerView } from './components/CookieBanner.view.jsx';
import { LegalFooterView } from './components/LegalFooter.view.jsx';
import { ConocemeView } from './features/conoceme/index.js';
import { ImpactoView } from './features/impacto/index.js';
import { ReconocimientosView } from './features/reconocimientos/index.js';
import { DestinationsView } from './features/destinations/index.js';
import { ComparadorView } from './features/comparador/index.js';
import { GaleriaView } from './features/galeria/index.js';
import { MediosView } from './features/medios/index.js';
import { HablemosView } from './features/hablemos/index.js';
import { GeovisorPageView } from './pages/GeovisorPage.view.jsx';
import { InfografiasPageView } from './pages/InfografiasPage.view.jsx';
import { LegadoPageView } from './pages/LegadoPage.view.jsx';

function RouteContent({ pathname, navigate }) {
  if (pathname === '/geovisor') return <GeovisorPageView onNavigate={navigate} />;
  if (pathname === '/infografias') return <><InfografiasPageView onNavigate={navigate} /><HablemosView /></>;
  if (pathname === '/legado') return <><LegadoPageView onNavigate={navigate} /><HablemosView /></>;
  return (
    <>
      <ConocemeView onNavigate={navigate} />
      <ScrollManifestoView />
      <OceanWaveDivider topColor="#04213C" bottomColor="#072642" />
      <ImpactoView onNavigate={navigate} />
      <OceanWaveDivider topColor="#072642" bottomColor="#062848" />
      <ReconocimientosView />
      <OceanWaveDivider topColor="#062848" bottomColor="#FAF7F2" />
      <DestinationsView onNavigate={navigate} />
      <ComparadorView onNavigate={navigate} />
      <GaleriaView />
      <MediosView />
      <HablemosView />
    </>
  );
}

export function App() {
  const scrollRef = useScrollProgress();
  const { pathname, navigate } = useRouter();
  useMotionFX();
  const isGeovisor = pathname === '/geovisor';

  if (isGeovisor) {
    return (
      <>
        <PreloaderView />
        <GeovisorPageView onNavigate={navigate} />
        <CookieBannerView />
      </>
    );
  }

  return (
    <>
      <div ref={scrollRef} className="scroll-progress" aria-hidden="true" />
      <PreloaderView />
      <NavbarView pathname={pathname} onNavigate={navigate} />
      <main id="contenido-principal">
        <RouteContent pathname={pathname} navigate={navigate} />
      </main>
      <LegalFooterView />
      <BackToTopView />
      <CookieBannerView />
    </>
  );
}
