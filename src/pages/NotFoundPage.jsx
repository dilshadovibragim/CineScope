import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

function Reel() {
  return (
    <svg className="reel" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="60" cy="60" r="8" fill="currentColor" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <circle key={deg} cx="60" cy="28" r="12" fill="none" stroke="currentColor" strokeWidth="3" transform={`rotate(${deg} 60 60)`} />
      ))}
    </svg>
  );
}

export default function NotFoundPage() {
  useDocumentTitle('Page not found');
  return (
    <div className="container notfound">
      <Reel />
      <p className="eyebrow">Error 404</p>
      <h1 className="page__title">This scene was cut.</h1>
      <p className="page__lead">The page you’re looking for doesn’t exist or has moved.</p>
      <div className="notfound__actions">
        <Button as={Link} to="/">
          Back to home
        </Button>
        <Button as={Link} to="/movies" variant="secondary">
          Discover movies
        </Button>
      </div>
    </div>
  );
}
