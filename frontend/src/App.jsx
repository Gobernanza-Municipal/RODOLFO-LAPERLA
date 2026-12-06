import React from 'react';
import { useScrollProgress } from './core/hooks/useScrollProgress.hook.js';
import { useMotionFX } from './core/hooks/useMotionFX.hook.js';
import { useRouter } from './core/hooks/useRouter.hook.js';
import { PreloaderView } from './components/Preloader.view.jsx';
import { NavbarView } from './components/Navbar.view.jsx';
import { BackToTopView } from './components/BackToTop.view.jsx';
import { CookieBannerView } from './components/CookieBanner.view.jsx';
import { LegalFooterView } from './components/LegalFooter.view.jsx';
import { HablemosView } from './features/hablemos/index.js';
import { GeovisorPageView } from './pages/GeovisorPage.view.jsx';
import { HomePageView } from './features/home/index.js';
import { InfografiasPageView } from './pages/InfografiasPage.view.jsx';
import { LegadoPageView } from './pages/LegadoPage.view.jsx';

function RouteContent({ pathname, navigate }) {
  if (pathname === '/geovisor') return <GeovisorPageView onNavigate={navigate} />;
  if (pathname === '/infografias') return <><InfografiasPageView onNavigate={navigate} /><HablemosView /></>;
  if (pathname === '/legado') return <><LegadoPageView onNavigate={navigate} /><HablemosView /></>;
  return null;
}

export function App() {
  const scrollRef = useScrollProgress();
  const { pathname, navigate } = useRouter();
  useMotionFX(pathname);
  const isGeovisor = pathname === '/geovisor';

  if (!['/geovisor', '/infografias', '/legado'].includes(pathname)) {
    return (
      <>
        <div ref={scrollRef} className="scroll-progress" aria-hidden="true" />
        <PreloaderView />
        <HomePageView onNavigate={navigate} />
        <LegalFooterView />
        <BackToTopView />
        <CookieBannerView />
      </>
    );
  }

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
