import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { discoverMovies } from '../services/movieApi.js';

/** Search results cannot be filtered/sorted by TMDB, so these two run on the loaded results. */
export function applyClientRules(items, { genre, sort }) {
  let list = items;
  if (genre) list = list.filter((m) => m.genres.some((g) => String(g.id) === String(genre)));
  if (sort === 'vote_average.desc') list = [...list].sort((a, b) => b.rating - a.rating);
  else if (sort === 'primary_release_date.desc') {
    list = [...list].sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
  }
  return list;
}

/**
 * Loads page 1 for the given filters and appends further pages on loadMore().
 * Filters changing resets the list. In-flight requests are aborted when they become stale.
 */
export default function useMovieDiscovery({ query, genre, year, sort }) {
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState({ page: 0, totalPages: 1, totalResults: 0 });
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [moreStatus, setMoreStatus] = useState('idle'); // idle | loading | error
  const [error, setError] = useState(null);
  const [nonce, setNonce] = useState(0);
  const controllerRef = useRef(null);

  const filterKey = `${query}|${genre}|${year}|${sort}`;

  useEffect(() => {
    const controller = new AbortController();
    controllerRef.current?.abort();
    controllerRef.current = controller;
    setStatus('loading');
    setMoreStatus('idle');
    setError(null);
    discoverMovies({ query, genre, year, sort, page: 1, signal: controller.signal })
      .then((res) => {
        if (controller.signal.aborted) return;
        setItems(res.results);
        setMeta({ page: res.page, totalPages: res.totalPages, totalResults: res.totalResults });
        setStatus('ready');
      })
      .catch((err) => {
        if (controller.signal.aborted || err?.name === 'AbortError') return;
        setError(err);
        setItems([]);
        setStatus('error');
      });
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterKey, nonce]);

  const loadMore = useCallback(async () => {
    if (moreStatus === 'loading' || meta.page >= meta.totalPages) return;
    const controller = controllerRef.current;
    setMoreStatus('loading');
    try {
      const res = await discoverMovies({ query, genre, year, sort, page: meta.page + 1, signal: controller?.signal });
      if (controller?.signal.aborted) return;
      setItems((prev) => {
        const seen = new Set(prev.map((m) => String(m.id)));
        return [...prev, ...res.results.filter((m) => !seen.has(String(m.id)))];
      });
      setMeta({ page: res.page, totalPages: res.totalPages, totalResults: res.totalResults });
      setMoreStatus('idle');
    } catch (err) {
      if (err?.name === 'AbortError') return;
      setMoreStatus('error');
    }
  }, [moreStatus, meta, query, genre, year, sort]);

  const visible = useMemo(
    () => (query.trim() ? applyClientRules(items, { genre, sort }) : items),
    [items, query, genre, sort],
  );

  return {
    items: visible,
    loadedCount: items.length,
    totalResults: meta.totalResults,
    status,
    error,
    moreStatus,
    hasMore: meta.page < meta.totalPages,
    loadMore,
    retry: () => setNonce((n) => n + 1),
  };
}
