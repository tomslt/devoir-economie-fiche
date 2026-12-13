import { Link } from '../lib/router';
import { PageHead } from '../components/ui';

export function NotFound() {
  return (
    <>
      <PageHead title="Page introuvable" sub="Ce lien ne correspond à aucune page du site." />
      <Link to="/" className="btn btn-primary">
        Revenir à l’accueil
      </Link>
    </>
  );
}
