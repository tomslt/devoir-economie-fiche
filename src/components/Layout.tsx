import type { ReactNode } from 'react';
import { Link, useRoute } from '../lib/router';
import { Icon, type IconName } from './Icon';

const NAV: { to: string; label: string; short: string; icon: IconName; match: string }[] = [
  { to: '/', label: 'Accueil', short: 'Accueil', icon: 'home', match: '' },
  { to: '/cours', label: 'Cours', short: 'Cours', icon: 'book', match: 'cours' },
  { to: '/cartes', label: 'Flashcards', short: 'Cartes', icon: 'cards', match: 'cartes' },
  { to: '/entrainement', label: 'Entraînement', short: 'S’entraîner', icon: 'target', match: 'entrainement' },
  { to: '/examen', label: 'Mode examen', short: 'Examen', icon: 'pen', match: 'examen' },
];

export function Layout({ children }: { children: ReactNode }) {
  const { segments } = useRoute();
  const first = segments[0] ?? '';
  const isActive = (m: string) => (m === '' ? first === '' : first === m);

  return (
    <div className="shell">
      <a className="skip" href="#contenu">
        Aller au contenu
      </a>
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="wordmark" aria-label="Devoir économie, accueil">
            Devoir économie
          </Link>
          <nav className="topnav" aria-label="Navigation principale">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} aria-current={isActive(n.match) ? 'page' : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
          <Link to="/express" className="topbar-express" aria-current={first === 'express' ? 'page' : undefined}>
            <Icon name="bolt" size={18} />
            <span>Révision express</span>
          </Link>
        </div>
      </header>
      <main id="contenu" className="main">
        {children}
      </main>
      <nav className="tabbar" aria-label="Navigation principale">
        {NAV.map((n) => (
          <Link key={n.to} to={n.to} aria-current={isActive(n.match) ? 'page' : undefined}>
            <Icon name={n.icon} size={22} />
            <span>{n.short}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
