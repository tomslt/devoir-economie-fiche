import { useSyncExternalStore, type AnchorHTMLAttributes, type ReactNode } from 'react';

// Routeur minimal à ancre (#/chemin?requete) : compatible GitHub Pages sans configuration serveur.

function getHash(): string {
  const raw = window.location.hash.replace(/^#/, '');
  return raw === '' ? '/' : raw;
}

function subscribe(cb: () => void): () => void {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
}

export interface Route {
  path: string;
  segments: string[];
  query: URLSearchParams;
}

export function parseRoute(hash: string): Route {
  const [pathPart, queryPart = ''] = hash.split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const segments = path.split('/').filter(Boolean).map((s) => decodeURIComponent(s));
  return { path, segments, query: new URLSearchParams(queryPart) };
}

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, getHash, () => '/');
  return parseRoute(hash);
}

export function navigate(to: string, replace = false): void {
  const target = `#${to}`;
  if (replace) {
    window.location.replace(target);
  } else {
    window.location.hash = to;
  }
}

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  children: ReactNode;
}

export function Link({ to, children, ...rest }: LinkProps) {
  return (
    <a href={`#${to}`} {...rest}>
      {children}
    </a>
  );
}
