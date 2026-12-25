import { API_KEY, LANGUAGE, PROXY_URL, READ_TOKEN } from './config.js';

const TMDB_BASE = 'https://api.themoviedb.org/3';
const DEFAULT_TTL = 5 * 60 * 1000; // 5 minutes
const cache = new Map();

export class ApiError extends Error {
  constructor(message, { status = 0, network = false } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.network = network;
  }
}

function buildParams(params) {
  const qs = new URLSearchParams({ language: LANGUAGE });
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') qs.set(key, String(value));
  }
  return qs;
}

/**
 * GET a TMDB endpoint (path like "/movie/popular") and return parsed JSON.
 * Successful responses are kept in memory for `ttl` ms so going back/forward is instant.
 */
export async function tmdbGet(path, params = {}, { signal, ttl = DEFAULT_TTL } = {}) {
  const qs = buildParams(params);
  const headers = { Accept: 'application/json' };
  let url;

  if (PROXY_URL) {
    qs.set('path', path);
    url = `${PROXY_URL}?${qs}`;
  } else {
    if (READ_TOKEN) headers.Authorization = `Bearer ${READ_TOKEN}`;
    else qs.set('api_key', API_KEY);
    url = `${TMDB_BASE}${path}?${qs}`;
  }

  const cacheKey = `${path}?${[...qs].filter(([k]) => k !== 'api_key').join('&')}`;
  const hit = cache.get(cacheKey);
  if (hit && hit.expires > Date.now()) return hit.data;

  let res;
  try {
    res = await fetch(url, { headers, signal });
  } catch (err) {
    if (err?.name === 'AbortError') throw err;
    throw new ApiError('Could not reach the movie service. Check your connection and try again.', {
      network: true,
    });
  }

  let body = null;
  try {
    body = await res.json();
  } catch {
    /* non-JSON body */
  }

  if (!res.ok) {
    const message =
      res.status === 401
        ? 'The TMDB credentials were rejected. Check your API key or token.'
        : res.status === 404
          ? 'That movie could not be found.'
          : res.status === 429
            ? 'Too many requests. Please wait a moment and retry.'
            : body?.status_message || `The movie service returned an error (${res.status}).`;
    throw new ApiError(message, { status: res.status });
  }

  cache.set(cacheKey, { data: body, expires: Date.now() + ttl });
  return body;
}
