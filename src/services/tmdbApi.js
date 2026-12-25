import { ApiError, tmdbGet } from './tmdbClient.js';
import { mapMovieDetails, mapMovieSummary } from './tmdbMappers.js';

const DAY = 24 * 60 * 60 * 1000;
const MAX_TMDB_PAGES = 500; // TMDB does not serve pages beyond 500

export async function getGenres({ signal } = {}) {
  const data = await tmdbGet('/genre/movie/list', {}, { signal, ttl: DAY });
  return data.genres ?? [];
}

async function getGenreMap(signal) {
  const genres = await getGenres({ signal });
  return Object.fromEntries(genres.map((g) => [g.id, g.name]));
}

async function listFrom(path, params, signal) {
  const [data, genreMap] = await Promise.all([tmdbGet(path, params, { signal }), getGenreMap(signal)]);
  return {
    results: (data.results ?? []).map((raw) => mapMovieSummary(raw, genreMap)),
    page: data.page ?? 1,
    totalPages: Math.min(data.total_pages ?? 1, MAX_TMDB_PAGES),
    totalResults: data.total_results ?? 0,
  };
}

export async function getTrending({ signal } = {}) {
  return (await listFrom('/trending/movie/day', {}, signal)).results;
}
export async function getPopular({ signal } = {}) {
  return (await listFrom('/movie/popular', {}, signal)).results;
}
export async function getTopRated({ signal } = {}) {
  return (await listFrom('/movie/top_rated', {}, signal)).results;
}
export async function getUpcoming({ signal } = {}) {
  return (await listFrom('/movie/upcoming', {}, signal)).results;
}

/**
 * Search (when `query` is set) or discover. TMDB's search endpoint cannot filter by genre or
 * sort, so for searches those two are applied client-side by the caller.
 */
export function discoverMovies({ query = '', genre = '', year = '', sort = 'popularity.desc', page = 1, signal } = {}) {
  const q = query.trim();
  if (q) {
    return listFrom('/search/movie', { query: q, page, include_adult: false, primary_release_year: year }, signal);
  }
  const today = new Date().toISOString().slice(0, 10);
  return listFrom(
    '/discover/movie',
    {
      page,
      include_adult: false,
      include_video: false,
      sort_by: sort,
      with_genres: genre,
      primary_release_year: year,
      // Without a vote floor, "highest rated" is dominated by titles with a single vote.
      'vote_count.gte': sort === 'vote_average.desc' ? 200 : undefined,
      // "Newest" should mean released, not announced.
      'primary_release_date.lte': sort === 'primary_release_date.desc' ? today : undefined,
    },
    signal,
  );
}

export async function getMovieDetails(id, { signal } = {}) {
  if (!/^\d+$/.test(String(id))) throw new ApiError('That movie could not be found.', { status: 404 });
  const [raw, genreMap] = await Promise.all([
    tmdbGet(
      `/movie/${id}`,
      { append_to_response: 'credits,videos,recommendations,similar', include_video_language: 'en,null' },
      { signal },
    ),
    getGenreMap(signal),
  ]);
  return mapMovieDetails(raw, genreMap);
}
