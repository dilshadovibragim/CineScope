import { ApiError } from './tmdbClient.js';
import { buildDemoMovies, DEMO_GENRES } from './demoData.js';

/**
 * Same surface as tmdbApi.js but backed by fictional demo data. Small delays make loading states
 * visible during development.
 */
const PAGE_SIZE = 12;
const movies = buildDemoMovies();
const today = () => new Date().toISOString().slice(0, 10);
const wait = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

const byPopularity = (a, b) => b.popularity - a.popularity;
const released = (m) => m.releaseDate <= today();

export async function getGenres() {
  await wait(80);
  return DEMO_GENRES;
}
export async function getTrending() {
  await wait();
  return [...movies].filter(released).sort(byPopularity).slice(0, 10);
}
export async function getPopular() {
  await wait();
  return [...movies].filter(released).sort((a, b) => b.voteCount - a.voteCount).slice(0, 14);
}
export async function getTopRated() {
  await wait();
  return [...movies].filter((m) => released(m) && m.voteCount >= 1000).sort((a, b) => b.rating - a.rating).slice(0, 14);
}
export async function getUpcoming() {
  await wait();
  return movies.filter((m) => !released(m)).sort((a, b) => a.releaseDate.localeCompare(b.releaseDate));
}

export async function discoverMovies({ query = '', genre = '', year = '', sort = 'popularity.desc', page = 1 } = {}) {
  await wait();
  let list = [...movies];
  const q = query.trim().toLowerCase();
  if (q) list = list.filter((m) => m.title.toLowerCase().includes(q));
  else {
    if (genre) list = list.filter((m) => m.genres.some((g) => String(g.id) === String(genre)));
    if (sort === 'vote_average.desc') list = list.filter((m) => m.voteCount >= 1000);
    if (sort === 'primary_release_date.desc') list = list.filter(released);
  }
  if (year) list = list.filter((m) => m.year === String(year));

  if (!q) {
    if (sort === 'vote_average.desc') list.sort((a, b) => b.rating - a.rating);
    else if (sort === 'primary_release_date.desc') list.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
    else list.sort(byPopularity);
  } else list.sort(byPopularity);

  const totalResults = list.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / PAGE_SIZE));
  return {
    results: list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    page,
    totalPages,
    totalResults,
  };
}

export async function getMovieDetails(id) {
  await wait(300);
  const movie = movies.find((m) => m.id === String(id));
  if (!movie) throw new ApiError('That movie could not be found.', { status: 404 });
  const genreIds = new Set(movie.genres.map((g) => g.id));
  return {
    ...movie,
    status: released(movie) ? 'Released (demo)' : 'Upcoming (demo)',
    originalLanguage: '',
    spokenLanguages: [],
    homepage: '',
    budget: 0,
    revenue: 0,
    countries: [],
    companies: [],
    directors: [],
    cast: [], // demo mode never invents people
    trailer: null,
    similar: movies
      .filter((m) => m.id !== movie.id && m.genres.some((g) => genreIds.has(g.id)))
      .sort(byPopularity)
      .slice(0, 12),
  };
}
