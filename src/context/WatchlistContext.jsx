import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { storage } from '../utils/storage.js';
import { useToast } from './ToastContext.jsx';

/**
 * Watchlist persisted in localStorage.
 * We store a small snapshot per film (enough to render a card offline) plus `savedAt`/`addedAt`.
 * Ids are unique: adding an existing film is a no-op.
 */
const KEY = 'cinescope:watchlist:v1';
const WatchlistContext = createContext(null);

const sameId = (a, b) => String(a) === String(b);

function toSnapshot(movie, previous) {
  return {
    id: movie.id,
    title: movie.title,
    year: movie.year || '',
    releaseDate: movie.releaseDate || '',
    rating: movie.rating || 0,
    voteCount: movie.voteCount || 0,
    posterPath: movie.posterPath || null,
    backdropPath: movie.backdropPath || null,
    genres: (movie.genres ?? []).map((g) => ({ id: g.id, name: g.name })),
    hue: movie.hue ?? 0,
    isDemo: Boolean(movie.isDemo),
    addedAt: previous?.addedAt ?? Date.now(),
    savedAt: Date.now(),
  };
}

function load() {
  const raw = storage.read(KEY, []);
  if (!Array.isArray(raw)) return [];
  const seen = new Set();
  return raw.filter((m) => {
    const ok = m && (typeof m.id === 'number' || typeof m.id === 'string') && typeof m.title === 'string';
    if (!ok || seen.has(String(m.id))) return false;
    seen.add(String(m.id));
    return true;
  });
}

export function WatchlistProvider({ children }) {
  const toast = useToast();
  const [items, setItems] = useState(load);
  const [storageOk, setStorageOk] = useState(true);
  const itemsRef = useRef(items);
  itemsRef.current = items;

  const commit = useCallback((next) => {
    itemsRef.current = next;
    setItems(next);
    setStorageOk(storage.write(KEY, next));
  }, []);

  // Keep several tabs in sync.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === KEY) setItems(load());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const has = useCallback((id) => itemsRef.current.some((m) => sameId(m.id, id)), []);

  const add = useCallback(
    (movie, { silent = false } = {}) => {
      if (itemsRef.current.some((m) => sameId(m.id, movie.id))) return;
      commit([toSnapshot(movie), ...itemsRef.current]);
      if (!silent) toast.success(`Added “${movie.title}” to your watchlist`);
    },
    [commit, toast],
  );

  const remove = useCallback(
    (id, { silent = false } = {}) => {
      const target = itemsRef.current.find((m) => sameId(m.id, id));
      if (!target) return;
      commit(itemsRef.current.filter((m) => !sameId(m.id, id)));
      if (!silent) {
        toast.info(`Removed “${target.title}”`, {
          label: 'Undo',
          onClick: () => {
            if (!itemsRef.current.some((m) => sameId(m.id, id))) {
              commit([target, ...itemsRef.current].sort((a, b) => b.addedAt - a.addedAt));
            }
          },
        });
      }
    },
    [commit, toast],
  );

  const toggle = useCallback(
    (movie) => (itemsRef.current.some((m) => sameId(m.id, movie.id)) ? remove(movie.id) : add(movie)),
    [add, remove],
  );

  const clear = useCallback(() => {
    const previous = itemsRef.current;
    if (!previous.length) return;
    commit([]);
    toast.info('Watchlist cleared', { label: 'Undo', onClick: () => commit(previous) });
  }, [commit, toast]);

  /** Replace stored snapshots with fresher data (keeps addedAt). */
  const refresh = useCallback(
    (movies) => {
      const byId = new Map(movies.map((m) => [String(m.id), m]));
      commit(itemsRef.current.map((m) => (byId.has(String(m.id)) ? toSnapshot(byId.get(String(m.id)), m) : m)));
    },
    [commit],
  );

  const value = useMemo(
    () => ({ items, count: items.length, has, add, remove, toggle, clear, refresh, storageOk }),
    [items, has, add, remove, toggle, clear, refresh, storageOk],
  );
  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>;
}

export const useWatchlist = () => {
  const ctx = useContext(WatchlistContext);
  if (!ctx) throw new Error('useWatchlist must be used inside <WatchlistProvider>');
  return ctx;
};
