# CineScope: Movie Discovery Platform

A cinematic movie discovery app built with **React + Vite**. Browse trending, popular, top-rated and
upcoming films, search and filter the catalogue, read details (cast, trailer, similar films) and keep
a watchlist that survives refresh. Movie data comes from the [TMDB API](https://developer.themoviedb.org/docs/getting-started).

> Repository name: `cinescope-movie-discovery`

## Screenshots

Add your own after you run the app with a TMDB key (put the files in `docs/screenshots/`):

| Home | Movies | Details | Watchlist |
| --- | --- | --- | --- |
| `docs/screenshots/home.png` | `docs/screenshots/movies.png` | `docs/screenshots/details.png` | `docs/screenshots/watchlist.png` |

## Features

- **Home**: switchable cinematic hero (5 trending films), search, trending / popular / top-rated / upcoming rows
  (each loads, fails and retries on its own), genre browsing.
- **/movies**: title search (debounced), genre, release year and sort (popularity, rating, release date),
  "Load more" pagination, skeletons, empty and error states. **Filters live in the URL**, so searches can be shared.
- **/movie/:id**: backdrop, poster, tagline, overview, rating, runtime, genres, details, top cast, director,
  click-to-load YouTube trailer (privacy-friendly `youtube-nocookie`), recommendations. Anything TMDB doesn't
  provide is simply not shown; nothing is invented.
- **/watchlist**: add/remove from any card, no duplicates, saved in LocalStorage, sort, clear all, **Undo** toasts,
  empty state. Synced between browser tabs.
- Light/dark theme toggle (remembered, no flash on load), toast notifications, custom 404, error boundary,
  keyboard-friendly navigation, skip link, `prefers-reduced-motion` support, responsive from 320px to 1920px.
- **Demo mode** with clearly labelled fictional films when no API key is configured.

## Tech stack

React 18, Vite, React Router 6, Framer Motion, Lucide React, plain organised CSS (design tokens),
LocalStorage. No other runtime dependencies.

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173
```

With no configuration the app runs in **demo mode** (a red banner says so, and every poster is a generated
placeholder). To use real data, set up TMDB below.

## TMDB API setup

1. Create a free account at <https://www.themoviedb.org/signup> and request an API key at
   <https://www.themoviedb.org/settings/api> (free for non-commercial use).
2. Copy `.env.example` to `.env` and fill **one** of:
   - `VITE_TMDB_READ_TOKEN`: the **API Read Access Token** (sent as `Authorization: Bearer ...`), or
   - `VITE_TMDB_API_KEY`: the v3 API Key (sent as `api_key=...`).
3. Restart `npm run dev`. The demo banner disappears and real data loads.

`.env` is git-ignored; never commit it.

### Important: keep your token private in production

Every `VITE_*` variable is compiled into the public JavaScript, so anyone can read it in the browser. That is
acceptable for local development. For a deployed site use the included **serverless proxy**
(`netlify/functions/tmdb.mjs`), which keeps the token on the server:

1. In Netlify → Site settings → Environment variables add `TMDB_READ_ACCESS_TOKEN` (no `VITE_` prefix).
2. Add `VITE_TMDB_PROXY_URL=/api/tmdb` as well, then redeploy.

The browser then only talks to `/api/tmdb`; the function allows only the read-only endpoints this app uses.
(Using Vercel? Port the ~40 lines of that file to `api/tmdb.js`.) To test the proxy locally use `netlify dev`.

### TMDB terms (read before publishing)

- Free use is for **non-commercial** projects such as a portfolio. Commercial use needs a TMDB agreement.
- **Attribution is required.** The footer shows the required notice automatically. TMDB also asks you to show
  its logo: download it from <https://www.themoviedb.org/about/logos-attribution>, save it as
  `public/tmdb-logo.svg`, and set `VITE_SHOW_TMDB_LOGO=true`. The logo is not bundled because it is TMDB's asset.
- Don't keep TMDB data forever: watchlist snapshots older than 30 days are refreshed when the watchlist opens.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | start the dev server |
| `npm run build` | production build into `dist/` |
| `npm run preview` | serve the production build locally |

## How the code is organised

```
src/
  app/          App.jsx (page shell, transitions, error boundary) and router.jsx (routes, lazy pages)
  pages/        one file per route: Home, Movies, MovieDetails, Watchlist, NotFound
  components/
    layout/     Header, Footer, PageTransition
    ui/         generic pieces with no movie knowledge: Button, Skeleton, ErrorState, EmptyState, Toast helpers, SearchBar...
    movie/      movie-specific pieces: MovieCard, MovieGrid, MovieRow, Hero, PosterImage, CastList, TrailerSection...
  services/     everything that talks to data. UI never calls fetch directly:
                  movieApi.js   the only module pages import; picks live or demo
                  tmdbClient.js fetch wrapper (auth, caching, error messages)
                  tmdbApi.js    endpoint functions      tmdbMappers.js  TMDB shape -> app shape
                  demoApi.js / demoData.js   fictional demo films
  hooks/        useAsync, useMovieDiscovery (filters + load more), useDebouncedValue, useGenres, useDocumentTitle
  context/      Theme, Toast and Watchlist providers (global state)
  utils/        formatting helpers, image URL builders, safe localStorage wrapper, constants
  styles/       tokens.css (colours/spacing, dark + light), base, layout, ui, movie, pages
netlify/functions/tmdb.mjs   optional serverless proxy that hides the token
```

Ideas worth studying: `useAsync` (loading/error/retry + cancelling stale requests), `useMovieDiscovery`
(accumulating pages, abort on filter change), URL-as-state in `MoviesPage`, and how `tmdbMappers.js` isolates
TMDB's field names from the UI.

## Deploy

**Netlify**: push to GitHub, "Import project" in Netlify. `netlify.toml` already sets the build command, publish
folder, SPA redirect (so `/movie/123` survives refresh) and the functions folder. Add the environment variables
from the proxy section above.

**Vercel**: framework preset "Vite"; add a rewrite of all paths to `/index.html` (`vercel.json`:
`{"rewrites":[{"source":"/(.*)","destination":"/index.html"}]}`). Use `VITE_TMDB_PROXY_URL` with your own
`api/tmdb.js` function, or accept that a client-side token is public.

## Known limitations

- TMDB's search endpoint can't filter by genre or sort, so while searching those two apply to the results loaded
  so far (the page says so). Without a search query, genre/year/sort are done by TMDB itself.
- Only English metadata is requested by default (`VITE_TMDB_LANGUAGE` changes it).
- The watchlist lives in this browser's LocalStorage: it isn't shared between devices.
- No unit/e2e test suite is included yet, and there's no ESLint config.

## Future improvements

TV shows, user accounts with a synced watchlist, infinite scroll option, actor pages, "where to watch" data
(TMDB provides it via JustWatch with its own attribution rules), automated tests (Vitest + Playwright).
