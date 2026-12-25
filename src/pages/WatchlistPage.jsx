import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Trash2 } from 'lucide-react';
import MovieGrid from '../components/movie/MovieGrid.jsx';
import Button from '../components/ui/Button.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { useWatchlist } from '../context/WatchlistContext.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { getMovieDetails, IS_DEMO } from '../services/movieApi.js';
import { SNAPSHOT_MAX_AGE_DAYS, WATCHLIST_SORTS } from '../utils/constants.js';

export default function WatchlistPage() {
  useDocumentTitle('Watchlist', 'Movies you saved to watch later.');
  const { items, count, clear, refresh, storageOk } = useWatchlist();
  const [sort, setSort] = useState('added');
  const refreshed = useRef(false);

  // TMDB data should not be kept indefinitely: refresh old snapshots when the page is opened.
  useEffect(() => {
    if (refreshed.current || IS_DEMO) return;
    refreshed.current = true;
    const cutoff = Date.now() - SNAPSHOT_MAX_AGE_DAYS * 24 * 60 * 60 * 1000;
    const stale = items.filter((m) => !m.isDemo && (m.savedAt ?? 0) < cutoff).slice(0, 8);
    if (!stale.length) return;
    Promise.allSettled(stale.map((m) => getMovieDetails(m.id))).then((results) => {
      const fresh = results.filter((r) => r.status === 'fulfilled').map((r) => r.value);
      if (fresh.length) refresh(fresh);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sorted = useMemo(() => {
    const list = [...items];
    if (sort === 'title') list.sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    else list.sort((a, b) => b.addedAt - a.addedAt);
    return list;
  }, [items, sort]);

  return (
    <div className="container page">
      <header className="page__head page__head--row">
        <div>
          <h1 className="page__title">Your watchlist</h1>
          <p className="page__lead" aria-live="polite">
            {count === 0 ? 'Nothing saved yet.' : `${count} ${count === 1 ? 'movie' : 'movies'} saved on this device.`}
          </p>
        </div>
        {count > 0 && (
          <div className="page__tools">
            <div className="field">
              <label htmlFor="wl-sort">Sort by</label>
              <select id="wl-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
                {WATCHLIST_SORTS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <Button variant="ghost" onClick={clear}>
              <Trash2 size={16} aria-hidden="true" /> Clear all
            </Button>
          </div>
        )}
      </header>

      {!storageOk && (
        <p className="demo-note" role="alert">
          Your browser is blocking local storage, so this watchlist won’t be remembered after you close the tab.
        </p>
      )}

      {count === 0 ? (
        <EmptyState icon={Bookmark} title="Your watchlist is empty" message="Tap the bookmark on any movie to save it here for later.">
          <Button as={Link} to="/movies">
            Discover movies
          </Button>
        </EmptyState>
      ) : (
        <>
          <h2 className="sr-only">Saved movies</h2>
          <MovieGrid movies={sorted} />
        </>
      )}
    </div>
  );
}
