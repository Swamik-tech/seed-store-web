import { useCallback, useEffect, useState } from 'react';

export interface ParsedRoute {
  path: string;
  segments: string[];
  query: URLSearchParams;
}

function parseHash(rawHash: string): ParsedRoute {
  const clean = (rawHash || '#/').replace(/^#/, '');
  const withSlash = clean.startsWith('/') ? clean : `/${clean}`;
  const [pathPart, queryPart = ''] = withSlash.split('?');
  const normalizedPath = pathPart === '' ? '/' : pathPart.replace(/\/+$/, '') || '/';
  const segments = normalizedPath.split('/').filter(Boolean);
  return {
    path: normalizedPath,
    segments,
    query: new URLSearchParams(queryPart),
  };
}

export function useHashRoute() {
  const [route, setRoute] = useState<ParsedRoute>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((to: string) => {
    const hash = to.startsWith('#') ? to : `#${to.startsWith('/') ? to : `/${to}`}`;
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    } else {
      setRoute(parseHash(hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return { route, navigate };
}
