import { useMemo } from 'react';
import Hero, { HeroSkeleton } from '../components/movie/Hero.jsx';
import MovieSection from '../components/movie/MovieRow.jsx';
import GenreGrid from '../components/movie/GenreGrid.jsx';
import ErrorState from '../components/ui/ErrorState.jsx';
import useAsync from '../hooks/useAsync.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { getPopular, getTopRated, getTrending, getUpcoming } from '../services/movieApi.js';

export default function HomePage() {
  useDocumentTitle(null, 'Browse trending, popular, top-rated and upcoming movies, explore genres and build your watchlist.');
  const trending = useAsync((signal) => getTrending({ signal }), []);

  // Prefer films that have a backdrop so the hero always looks cinematic.
  const featured = useMemo(() => {
    const list = trending.data ?? [];
    return [...list.filter((m) => m.backdropPath), ...list.filter((m) => !m.backdropPath)].slice(0, 5);
  }, [trending.data]);

  return (
    <>
      {trending.loading && <HeroSkeleton />}
      {trending.error && (
        <div className="container page">
          <ErrorState level={1} title="Couldn’t load featured movies" message={trending.error.message} onRetry={trending.reload} />
        </div>
      )}
      {featured.length > 0 && <Hero movies={featured} />}

      <div className="home-sections">
        <MovieSection id="row-trending" title="Trending movies" fetcher={getTrending} seeAllTo="/movies" />
        <MovieSection id="row-popular" title="Popular movies" fetcher={getPopular} seeAllTo="/movies?sort=popularity.desc" />
        <MovieSection id="row-top" title="Top rated" fetcher={getTopRated} seeAllTo="/movies?sort=vote_average.desc" />
        <MovieSection
          id="row-upcoming"
          title="Upcoming releases"
          fetcher={getUpcoming}
          emptyMessage="No upcoming releases to show right now."
        />
        <section className="container block" aria-labelledby="genres-title">
          <h2 id="genres-title" className="row__title">
            Browse by genre
          </h2>
          <GenreGrid />
        </section>
      </div>
    </>
  );
}
