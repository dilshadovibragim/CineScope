import { Link } from 'react-router-dom';
import { Logo } from './Header.jsx';
import { IS_DEMO } from '../../services/movieApi.js';
import { SHOW_TMDB_LOGO, TMDB_URL } from '../../utils/constants.js';

/** TMDB attribution is required whenever TMDB data or images are shown. */
function TmdbAttribution() {
  if (IS_DEMO) return <p className="footer__note">Demo mode: all films shown are fictional placeholders.</p>;
  return (
    <div className="attribution">
      {SHOW_TMDB_LOGO && (
        <a href={TMDB_URL} target="_blank" rel="noopener noreferrer" aria-label="The Movie Database (TMDB)">
          <img src="/tmdb-logo.svg" alt="TMDB" height="14" className="attribution__logo" />
        </a>
      )}
      <p className="footer__note">
        This product uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by{' '}
        <a href={TMDB_URL} target="_blank" rel="noopener noreferrer">
          TMDB<span className="sr-only"> (opens in a new tab)</span>
        </a>
        .
      </p>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <Logo />
          <p className="footer__tag">Discover films worth your evening.</p>
        </div>
        <nav aria-label="Footer" className="footer__nav">
          <Link to="/">Home</Link>
          <Link to="/movies">Movies</Link>
          <Link to="/watchlist">Watchlist</Link>
        </nav>
      </div>
      <div className="container footer__legal">
        <TmdbAttribution />
        <p className="footer__note">© {new Date().getFullYear()} CineScope · a portfolio project</p>
      </div>
    </footer>
  );
}
