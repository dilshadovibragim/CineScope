/**
 * The only module UI code imports for data. It forwards to the real TMDB implementation or to the
 * demo implementation depending on configuration (see config.js). Both return identical shapes.
 */
import { API_MODE, IS_DEMO } from './config.js';
import * as live from './tmdbApi.js';
import * as demo from './demoApi.js';

const impl = IS_DEMO ? demo : live;

export { API_MODE, IS_DEMO };
export const getGenres = (opts) => impl.getGenres(opts);
export const getTrending = (opts) => impl.getTrending(opts);
export const getPopular = (opts) => impl.getPopular(opts);
export const getTopRated = (opts) => impl.getTopRated(opts);
export const getUpcoming = (opts) => impl.getUpcoming(opts);
export const discoverMovies = (opts) => impl.discoverMovies(opts);
export const getMovieDetails = (id, opts) => impl.getMovieDetails(id, opts);
