/**
 * Optional serverless proxy for the TMDB API (Netlify Functions v2).
 *
 * Why: anything prefixed VITE_ ends up in the public JavaScript bundle. This function keeps the
 * TMDB token on the server (env var TMDB_READ_ACCESS_TOKEN) and the browser only talks to /api/tmdb.
 *
 * Only the read-only endpoints CineScope needs are allowed, GET only.
 */
const TMDB_BASE = 'https://api.themoviedb.org/3';

const ALLOWED_PATHS = [
  /^\/trending\/movie\/(day|week)$/,
  /^\/movie\/(popular|top_rated|upcoming)$/,
  /^\/movie\/\d+$/,
  /^\/genre\/movie\/list$/,
  /^\/discover\/movie$/,
  /^\/search\/movie$/,
];

const json = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers },
  });

export default async (request) => {
  if (request.method !== 'GET') return json({ status_message: 'Method not allowed' }, 405);

  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token) return json({ status_message: 'TMDB_READ_ACCESS_TOKEN is not configured on the server' }, 500);

  const incoming = new URL(request.url);
  const path = incoming.searchParams.get('path') || '';
  if (!ALLOWED_PATHS.some((re) => re.test(path))) {
    return json({ status_message: 'Endpoint not allowed' }, 400);
  }

  const upstream = new URL(TMDB_BASE + path);
  for (const [key, value] of incoming.searchParams) {
    if (key !== 'path' && key !== 'api_key') upstream.searchParams.set(key, value);
  }

  try {
    const res = await fetch(upstream, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    });
    const body = await res.text();
    return new Response(body, {
      status: res.status,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': res.ok ? 'public, max-age=300' : 'no-store',
      },
    });
  } catch {
    return json({ status_message: 'Could not reach TMDB' }, 502);
  }
};

export const config = { path: '/api/tmdb' };
