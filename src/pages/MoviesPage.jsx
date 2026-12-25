import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Film, Loader2, Search, X } from 'lucide-react';
import MovieGrid, { MovieGridSkeleton } from '../components/movie/MovieGrid.jsx';
import MovieFilters from '../components/movie/MovieFilters.jsx';
import Button from '../components/ui/Button.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import ErrorState from '../components/ui/ErrorState.jsx';
import useDebouncedValue from '../hooks/useDebouncedValue.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useGenres from '../hooks/useGenres.js';
import useMovieDiscovery from '../hooks/useMovieDiscovery.js';
import { DEFAULT_SORT, SORT_OPTIONS } from '../utils/constants.js';
import { formatCount } from '../utils/format.js';

/**
 * Filters live in the URL (?q=&genre=&year=&sort=) so a search can be shared, bookmarked and
 * survives refresh. The text box keeps its own state and writes to the URL after a short pause.
 */
export default function MoviesPage() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const genre = params.get('genre') ?? '';
  const year = params.get('year') ?? '';
  const rawSort = params.get('sort') ?? '';
  const sort = SORT_OPTIONS.some((o) => o.value === rawSort) ? rawSort : DEFAULT_SORT;

  const [input, setInput] = useState(query);
  const debounced = useDebouncedValue(input, 400);
  const lastPushed = useRef(query);

  const update = (key, value) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value && !(key === 'sort' && value === DEFAULT_SORT)) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );

  useEffect(() => {
    if (debounced !== lastPushed.current) {
      lastPushed.current = debounced;
      update('q', debounced.trim());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  // Back/forward or a link changed ?q= from outside: reflect it in the box.
  useEffect(() => {
    if (query !== lastPushed.current) {
      lastPushed.current = query;
      setInput(query);
    }
  }, [query]);

  const genres = useGenres();
  const discovery = useMovieDiscovery({ query, genre, year, sort });
  const { items, status, error, moreStatus, hasMore, loadMore, totalResults, retry } = discovery;

  useDocumentTitle(query ? `Search: ${query}` : 'Movies', 'Search and filter movies by title, genre, year and rating.');

  const canClear = Boolean(query || genre || year || sort !== DEFAULT_SORT);
  const clearAll = () => {
    lastPushed.current = '';
    setInput('');
    setParams({}, { replace: true });
  };

  return (
    <div className="container page">
      <header className="page__head">
        <h1 className="page__title">Discover movies</h1>
        <p className="page__lead">Search by title, then narrow by genre or year. Your filters are saved in the address bar.</p>
      </header>

      <form className="bigsearch" role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="movies-search" className="sr-only">
          Search movies by title
        </label>
        <Search size={20} aria-hidden="true" className="bigsearch__icon" />
        <input
          id="movies-search"
          type="search"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search movies by title…"
          autoComplete="off"
          enterKeyHint="search"
        />
        {input && (
          <button type="button" className="bigsearch__clear" aria-label="Clear search" onClick={() => setInput('')}>
            <X size={18} aria-hidden="true" />
          </button>
        )}
      </form>

      <MovieFilters
        genres={genres.data ?? []}
        genre={genre}
        year={year}
        sort={sort}
        onChange={update}
        onClear={clearAll}
        canClear={canClear}
        searching={Boolean(query.trim())}
      />

      <p className="results-count" role="status" aria-live="polite">
        {status === 'ready' &&
          (query.trim()
            ? `${formatCount(items.length)} shown · ${formatCount(totalResults)} matches for “${query}”`
            : `${formatCount(totalResults)} movies`)}
      </p>

      {status === 'loading' && <MovieGridSkeleton />}

      {status === 'error' && <ErrorState title="Couldn’t load movies" message={error?.message} onRetry={retry} />}

      {status === 'ready' && items.length === 0 && (
        <EmptyState
          icon={Film}
          title={query ? `No movies found for “${query}”` : 'No movies match these filters'}
          message="Check the spelling, try fewer filters, or search for something else."
        >
          {hasMore && (
            <Button variant="secondary" onClick={loadMore} disabled={moreStatus === 'loading'}>
              Load more results
            </Button>
          )}
          {canClear && <Button onClick={clearAll}>Clear all filters</Button>}
        </EmptyState>
      )}

      {status === 'ready' && items.length > 0 && (
        <>
          <h2 className="sr-only">Movie results</h2>
          <MovieGrid movies={items} />
          <div className="loadmore">
            {moreStatus === 'error' && (
              <p className="loadmore__error" role="alert">
                Couldn’t load more movies.
              </p>
            )}
            {hasMore && (
              <Button variant="secondary" size="lg" onClick={loadMore} disabled={moreStatus === 'loading'}>
                {moreStatus === 'loading' ? (
                  <>
                    <Loader2 size={18} className="spin" aria-hidden="true" /> Loading…
                  </>
                ) : moreStatus === 'error' ? (
                  'Try again'
                ) : (
                  'Load more'
                )}
              </Button>
            )}
            {!hasMore && items.length > 12 && <p className="muted">You’ve reached the end of the results.</p>}
          </div>
        </>
      )}
    </div>
  );
}
