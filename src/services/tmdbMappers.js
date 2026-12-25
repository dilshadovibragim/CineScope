import { hueFrom, yearOf } from '../utils/format.js';

/**
 * Converts raw TMDB objects into the one shape the UI uses, so components never depend on
 * TMDB field names (poster_path, vote_average...). Swapping the data source only touches services/.
 */
export function mapMovieSummary(raw, genreMap = {}) {
  const genres =
    raw.genres ??
    (raw.genre_ids ?? []).map((id) => ({ id, name: genreMap[id] })).filter((g) => g.name);
  return {
    id: raw.id,
    title: raw.title || raw.original_title || 'Untitled',
    tagline: raw.tagline || '',
    overview: raw.overview || '',
    releaseDate: raw.release_date || '',
    year: yearOf(raw.release_date),
    runtime: raw.runtime || 0,
    rating: raw.vote_average || 0,
    voteCount: raw.vote_count || 0,
    popularity: raw.popularity || 0,
    genres,
    posterPath: raw.poster_path || null,
    backdropPath: raw.backdrop_path || null,
    hue: hueFrom(raw.id),
    isDemo: false,
  };
}

/** Prefer an official YouTube trailer; never invent one when none exists. */
export function pickTrailer(videos = []) {
  const trailers = videos.filter((v) => v.site === 'YouTube' && v.type === 'Trailer' && v.key);
  if (!trailers.length) return null;
  trailers.sort(
    (a, b) =>
      Number(b.official) - Number(a.official) ||
      String(b.published_at || '').localeCompare(String(a.published_at || '')),
  );
  return { key: trailers[0].key, name: trailers[0].name || 'Trailer' };
}

export function mapMovieDetails(raw, genreMap = {}) {
  const base = mapMovieSummary(raw, genreMap);
  const crew = raw.credits?.crew ?? [];
  const recommended = raw.recommendations?.results ?? [];
  const similarRaw = recommended.length ? recommended : (raw.similar?.results ?? []);
  return {
    ...base,
    status: raw.status || '',
    originalLanguage: raw.original_language || '',
    spokenLanguages: (raw.spoken_languages ?? []).map((l) => l.english_name || l.name).filter(Boolean),
    homepage: raw.homepage || '',
    budget: raw.budget || 0,
    revenue: raw.revenue || 0,
    countries: (raw.production_countries ?? []).map((c) => c.name).filter(Boolean),
    companies: (raw.production_companies ?? []).map((c) => ({ id: c.id, name: c.name })),
    directors: crew.filter((c) => c.job === 'Director').map((c) => c.name),
    cast: (raw.credits?.cast ?? []).slice(0, 12).map((c) => ({
      id: c.id,
      name: c.name,
      character: c.character || '',
      profilePath: c.profile_path || null,
    })),
    trailer: pickTrailer(raw.videos?.results),
    similar: similarRaw
      .filter((m) => m.id !== raw.id)
      .slice(0, 14)
      .map((m) => mapMovieSummary(m, genreMap)),
  };
}
