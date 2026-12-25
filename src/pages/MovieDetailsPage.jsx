import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Play, SearchX } from 'lucide-react';
import BackdropImage from '../components/movie/BackdropImage.jsx';
import PosterImage from '../components/movie/PosterImage.jsx';
import FavoriteButton from '../components/movie/FavoriteButton.jsx';
import CastList from '../components/movie/CastList.jsx';
import TrailerSection from '../components/movie/TrailerSection.jsx';
import { MovieRow } from '../components/movie/MovieRow.jsx';
import Button from '../components/ui/Button.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import ErrorState from '../components/ui/ErrorState.jsx';
import Rating from '../components/ui/Rating.jsx';
import Skeleton from '../components/ui/Skeleton.jsx';
import useAsync from '../hooks/useAsync.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { getMovieDetails } from '../services/movieApi.js';
import { formatCount, formatDate, formatMoney, formatRuntime, isFutureDate } from '../utils/format.js';

function DetailsSkeleton() {
  return (
    <div aria-busy="true">
      <h1 className="sr-only">Loading movie</h1>
      <div className="details__hero skeleton" />
      <div className="container details__main">
        <div className="details__poster">
          <Skeleton className="skeleton--poster" />
        </div>
        <div className="details__info">
          <Skeleton style={{ width: 'min(28rem, 90%)', height: '3rem' }} />
          <Skeleton className="skeleton--line" style={{ width: '12rem' }} />
          <Skeleton className="skeleton--line" />
          <Skeleton className="skeleton--line" />
          <Skeleton className="skeleton--line skeleton--short" />
        </div>
      </div>
    </div>
  );
}

function Facts({ movie }) {
  const rows = [
    ['Release date', formatDate(movie.releaseDate)],
    ['Runtime', formatRuntime(movie.runtime)],
    ['Status', movie.status],
    ['Languages', movie.spokenLanguages.join(', ')],
    ['Countries', movie.countries.join(', ')],
    ['Budget', formatMoney(movie.budget)],
    ['Revenue', formatMoney(movie.revenue)],
    ['Production', movie.companies.map((c) => c.name).join(', ')],
  ].filter(([, value]) => value);
  if (!rows.length) return null;
  return (
    <section aria-labelledby="facts-title" className="block">
      <h2 id="facts-title" className="section-title">
        Details
      </h2>
      <dl className="facts">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function MovieDetailsPage() {
  const { id } = useParams();
  const { data: movie, loading, error, reload } = useAsync((signal) => getMovieDetails(id, { signal }), [id]);
  useDocumentTitle(movie ? movie.title : 'Movie', movie?.overview ? movie.overview.slice(0, 155) : undefined);

  if (loading) return <DetailsSkeleton />;

  if (error?.status === 404) {
    return (
      <div className="container page">
        <EmptyState level={1} icon={SearchX} title="Movie not found" message="This title doesn’t exist or may have been removed.">
          <Button as={Link} to="/movies">
            Discover movies
          </Button>
        </EmptyState>
      </div>
    );
  }
  if (error) {
    return (
      <div className="container page">
        <ErrorState level={1} title="Couldn’t load this movie" message={error.message} onRetry={reload}>
          <Button as={Link} to="/movies" variant="ghost" size="sm">
            Back to movies
          </Button>
        </ErrorState>
      </div>
    );
  }

  const upcoming = isFutureDate(movie.releaseDate);

  return (
    <article className="details">
      <div className="details__hero">
        <BackdropImage movie={movie} priority className="details__backdrop" />
        <div className="details__shade" aria-hidden="true" />
        <div className="container">
          <Link to="/movies" className="backlink">
            <ArrowLeft size={16} aria-hidden="true" /> All movies
          </Link>
        </div>
      </div>

      <div className="container details__main">
        <div className="details__poster">
          <PosterImage movie={movie} sizes="(min-width: 800px) 300px, 50vw" priority />
        </div>
        <div className="details__info">
          <h1 className="details__title">{movie.title}</h1>
          {movie.tagline && <p className="details__tagline">“{movie.tagline}”</p>}

          <div className="details__meta">
            <Rating value={movie.rating} votes={movie.voteCount} />
            {movie.voteCount > 0 && <span className="muted">{formatCount(movie.voteCount)} votes</span>}
            {movie.year && <span>{movie.year}</span>}
            {formatRuntime(movie.runtime) && <span>{formatRuntime(movie.runtime)}</span>}
            {upcoming && <span className="chip chip--static">Upcoming</span>}
          </div>

          {movie.genres.length > 0 && (
            <ul className="chips" aria-label="Genres">
              {movie.genres.map((g) => (
                <li key={g.id}>
                  <Link className="chip" to={`/movies?genre=${g.id}`}>
                    {g.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <p className="details__overview">{movie.overview || 'No overview is available for this movie yet.'}</p>
          {movie.directors.length > 0 && (
            <p className="details__credit">
              <span className="muted">Directed by</span> {movie.directors.join(', ')}
            </p>
          )}

          <div className="details__actions">
            <FavoriteButton movie={movie} variant="pill" className="btn--lg" />
            {movie.trailer && (
              <Button as="a" href="#trailer" variant="secondary" size="lg">
                <Play size={18} aria-hidden="true" fill="currentColor" /> Watch trailer
              </Button>
            )}
            {movie.homepage && (
              <Button as="a" href={movie.homepage} target="_blank" rel="noopener noreferrer" variant="ghost" size="lg">
                Official site <ExternalLink size={16} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </Button>
            )}
          </div>

          {movie.isDemo && (
            <p className="demo-note" role="note">
              Demo film: cast, trailer and production details are not available in demo mode.
            </p>
          )}
        </div>
      </div>

      <div className="container details__sections">
        <Facts movie={movie} />

        {movie.cast.length > 0 && (
          <section aria-labelledby="cast-title" className="block">
            <h2 id="cast-title" className="section-title">
              Top cast
            </h2>
            <CastList cast={movie.cast} />
          </section>
        )}

        {movie.trailer && (
          <section id="trailer" aria-labelledby="trailer-title" className="block">
            <h2 id="trailer-title" className="section-title">
              Trailer
            </h2>
            <TrailerSection movie={movie} trailer={movie.trailer} />
          </section>
        )}
      </div>

      {movie.similar.length > 0 && <MovieRow id="similar-title" title="More like this" movies={movie.similar} />}
    </article>
  );
}
