import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, Clapperboard, Menu, X } from 'lucide-react';
import SearchBar from '../ui/SearchBar.jsx';
import ThemeToggle from '../ui/ThemeToggle.jsx';
import { useWatchlist } from '../../context/WatchlistContext.jsx';
import { SITE_NAME } from '../../utils/constants.js';

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/movies', label: 'Movies' },
  { to: '/watchlist', label: 'Watchlist' },
];

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label={`${SITE_NAME}, home`}>
      <Clapperboard size={22} aria-hidden="true" />
      <span>
        Cine<b>Scope</b>
      </span>
    </Link>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const { count } = useWatchlist();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const onMovies = pathname === '/movies';
  // Home and movie pages start with a dark photo behind the header, so it needs light text there.
  const overPhoto = pathname === '/' || pathname.startsWith('/movie/');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const links = NAV.map((n) => (
    <NavLink key={n.to} to={n.to} end={n.end} className="nav__link">
      {n.label}
      {n.to === '/watchlist' && count > 0 && (
        <span className="nav__badge" aria-label={`${count} saved`}>
          {count}
        </span>
      )}
    </NavLink>
  ));

  return (
    <header className={`header${scrolled || open ? ' is-solid' : ''}${overPhoto ? ' header--photo' : ''}`}>
      <div className="container header__bar">
        <Logo />
        <nav className="nav" aria-label="Primary">
          {links}
        </nav>
        <div className="header__tools">
          {!onMovies && (
            <div className="header__search">
              <SearchBar variant="compact" id="header-search" placeholder="Search movies" />
            </div>
          )}
          <Link to="/watchlist" className="icon-btn header__bookmark" aria-label={`Watchlist, ${count} saved`}>
            <Bookmark size={18} aria-hidden="true" />
            {count > 0 && <span className="icon-btn__dot" aria-hidden="true" />}
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            <div className="container">
              {!onMovies && <SearchBar id="mobile-search" />}
              <nav className="mobile-menu__nav" aria-label="Mobile">
                {links}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
