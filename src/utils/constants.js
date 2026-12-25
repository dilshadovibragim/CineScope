export const SITE_NAME = 'CineScope';

export const SORT_OPTIONS = [
  { value: 'popularity.desc', label: 'Popularity' },
  { value: 'vote_average.desc', label: 'Rating' },
  { value: 'primary_release_date.desc', label: 'Release date' },
];
export const DEFAULT_SORT = SORT_OPTIONS[0].value;

export const WATCHLIST_SORTS = [
  { value: 'added', label: 'Recently added' },
  { value: 'title', label: 'Title (A–Z)' },
  { value: 'rating', label: 'Rating' },
];

export const TMDB_URL = 'https://www.themoviedb.org';
export const TMDB_LOGO_URL = `${TMDB_URL}/about/logos-attribution`;
export const SHOW_TMDB_LOGO = import.meta.env.VITE_SHOW_TMDB_LOGO === 'true';

/** Snapshots saved in the watchlist are refreshed from TMDB when older than this. */
export const SNAPSHOT_MAX_AGE_DAYS = 30;
