/**
 * Decides how CineScope gets its data. The first match wins:
 *   proxy  VITE_TMDB_PROXY_URL is set   -> calls your serverless proxy (token stays on the server)
 *   direct a token or key is set        -> calls api.themoviedb.org from the browser (dev use)
 *   demo   nothing is set               -> clearly labelled fictional demo films
 */
const env = import.meta.env;

export const PROXY_URL = (env.VITE_TMDB_PROXY_URL || '').trim();
export const READ_TOKEN = (env.VITE_TMDB_READ_TOKEN || '').trim();
export const API_KEY = (env.VITE_TMDB_API_KEY || '').trim();
export const LANGUAGE = (env.VITE_TMDB_LANGUAGE || 'en-US').trim();

export const API_MODE = PROXY_URL ? 'proxy' : READ_TOKEN || API_KEY ? 'direct' : 'demo';
export const IS_DEMO = API_MODE === 'demo';
