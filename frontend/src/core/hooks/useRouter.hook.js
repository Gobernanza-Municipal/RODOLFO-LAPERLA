import { useCallback, useEffect, useState } from 'react';

export function useRouter() {
  const [pathname, setPathname] = useState(() => (typeof window !== 'undefined' ? window.location.pathname : '/'));

  const navigate = useCallback((href) => {
    if (typeof window === 'undefined') return;
    const [rawPath, hash] = href.split('#');
    const targetPath = rawPath || '/';

    if (targetPath !== window.location.pathname) {
      window.history.pushState({}, '', href);
      setPathname(targetPath);
    } else if (hash) {
      window.history.pushState({}, '', href);
    }

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onPop = () => setPathname(window.location.pathname || '/');
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return { pathname, navigate };
}
