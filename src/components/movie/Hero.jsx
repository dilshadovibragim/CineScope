import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Info } from 'lucide-react';
import BackdropImage from './BackdropImage.jsx';
import FavoriteButton from './FavoriteButton.jsx';
import Button from '../ui/Button.jsx';
import Rating from '../ui/Rating.jsx';
import SearchBar from '../ui/SearchBar.jsx';
import Skeleton from '../ui/Skeleton.jsx';

const ease = [0.22, 1, 0.36, 1];

/** Cinematic feature area. Up to 5 highlighted films, switched manually (no auto-advance). */
export default function Hero({ movies }) {
  const [index, setIndex] = useState(0);
  const featured = movies.slice(0, 5);
  const movie = featured[index];

  return (
    <section className="hero" aria-label="Featured movies">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={movie.id}
          className="hero__stage"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          <BackdropImage movie={movie} priority className="hero__image" />
          <div className="hero__shade" aria-hidden="true" />
          <div className="container hero__content">
            <p className="eyebrow">Trending today</p>
            <h1 className="hero__title">{movie.title}</h1>
            <div className="hero__meta">
              <Rating value={movie.rating} votes={movie.voteCount} />
              {movie.year && <span>{movie.year}</span>}
              {movie.genres.slice(0, 3).map((g) => (
                <Link key={g.id} className="chip" to={`/movies?genre=${g.id}`}>
                  {g.name}
                </Link>
              ))}
            </div>
            {movie.overview && <p className="hero__overview">{movie.overview}</p>}
            <div className="hero__actions">
              <Button as={Link} to={`/movie/${movie.id}`} size="lg">
                <Info size={18} aria-hidden="true" /> View details
              </Button>
              <FavoriteButton movie={movie} variant="pill" className="btn--lg" />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="container hero__footer">
        <SearchBar variant="hero" id="hero-search" placeholder="Search for a film…" />
        {featured.length > 1 && (
          <div className="hero__dots" role="group" aria-label="Choose featured movie">
            {featured.map((m, i) => (
              <button
                key={m.id}
                type="button"
                className="hero__dot"
                aria-label={`Show ${m.title}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function HeroSkeleton() {
  return (
    <section className="hero hero--loading" aria-busy="true" aria-label="Loading featured movie">
      <div className="hero__stage">
        <div className="container hero__content" aria-hidden="true">
          <Skeleton className="skeleton--line" style={{ width: '8rem' }} />
          <Skeleton style={{ width: 'min(30rem, 80%)', height: '3.5rem' }} />
          <Skeleton className="skeleton--line" style={{ width: 'min(36rem, 90%)' }} />
          <Skeleton className="skeleton--line" style={{ width: 'min(30rem, 70%)' }} />
        </div>
      </div>
    </section>
  );
}
