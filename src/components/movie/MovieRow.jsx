import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard, { MovieCardSkeleton } from './MovieCard.jsx';
import ErrorState from '../ui/ErrorState.jsx';
import useAsync from '../../hooks/useAsync.js';

/** Horizontal, scroll-snapping row with previous/next buttons for mouse users. */
export function MovieRow({ title, movies, seeAllTo, id }) {
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure, movies]);

  const scrollBy = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <section className="row" aria-labelledby={id}>
      <div className="container">
        <div className="row__head">
          <h2 id={id} className="row__title">
            {title}
          </h2>
          <div className="row__tools">
            {seeAllTo && (
              <Link to={seeAllTo} className="link-arrow">
                See all <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
            <div className="row__nav">
              <button type="button" className="icon-btn" aria-label={`Scroll ${title} left`} disabled={edges.start} onClick={() => scrollBy(-1)}>
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button type="button" className="icon-btn" aria-label={`Scroll ${title} right`} disabled={edges.end} onClick={() => scrollBy(1)}>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <ul className="row__track" ref={trackRef} onScroll={measure}>
        {movies.map((m) => (
          <li className="row__item" key={m.id}>
            <MovieCard movie={m} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A row that loads its own data, with its own skeleton, error and retry. */
export default function MovieSection({ id, title, fetcher, seeAllTo, emptyMessage = 'Nothing to show right now.' }) {
  const { data, loading, error, reload } = useAsync((signal) => fetcher({ signal }), [fetcher]);

  if (loading) {
    return (
      <section className="row" aria-labelledby={id} aria-busy="true">
        <div className="container">
          <div className="row__head">
            <h2 id={id} className="row__title">
              {title}
            </h2>
          </div>
        </div>
        <ul className="row__track" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <li className="row__item" key={i}>
              <MovieCardSkeleton />
            </li>
          ))}
        </ul>
      </section>
    );
  }

  if (error) {
    return (
      <section className="row" aria-labelledby={id}>
        <div className="container">
          <h2 id={id} className="row__title">
            {title}
          </h2>
          <ErrorState compact title={`Couldn’t load ${title.toLowerCase()}`} message={error.message} onRetry={reload} />
        </div>
      </section>
    );
  }

  if (!data?.length) {
    return (
      <section className="row" aria-labelledby={id}>
        <div className="container">
          <h2 id={id} className="row__title">
            {title}
          </h2>
          <p className="muted">{emptyMessage}</p>
        </div>
      </section>
    );
  }

  return <MovieRow id={id} title={title} movies={data} seeAllTo={seeAllTo} />;
}
