import { Link } from 'react-router-dom';
import PosterImage from './PosterImage.jsx';
import FavoriteButton from './FavoriteButton.jsx';
import Rating from '../ui/Rating.jsx';

/** Poster card used in every grid and row. The title link stretches over the whole card. */
export default function MovieCard({ movie, priority = false }) {
  return (
    <article className="card">
      <div className="card__poster">
        <PosterImage movie={movie} priority={priority} />
        <Rating value={movie.rating} votes={movie.voteCount} className="card__rating" />
        {movie.isDemo && <span className="card__demo">Demo</span>}
      </div>
      {/* Sibling of the poster (not inside it): the poster gets a transform on hover, which would
          trap this button underneath the stretched title link. */}
      <FavoriteButton movie={movie} className="card__fav" />
      <div className="card__body">
        <h3 className="card__title">
          <Link to={`/movie/${movie.id}`} className="card__link">
            {movie.title}
          </Link>
        </h3>
        <p className="card__meta">{movie.year || 'Release date TBA'}</p>
      </div>
    </article>
  );
}

export function MovieCardSkeleton() {
  return (
    <div className="card card--skeleton" aria-hidden="true">
      <div className="card__poster skeleton" />
      <div className="skeleton skeleton--line" />
      <div className="skeleton skeleton--line skeleton--short" />
    </div>
  );
}
