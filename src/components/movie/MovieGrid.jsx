import { AnimatePresence, motion } from 'framer-motion';
import MovieCard, { MovieCardSkeleton } from './MovieCard.jsx';

/** Responsive poster grid. New items fade in; skeleton variant mirrors the final layout. */
export default function MovieGrid({ movies }) {
  return (
    <ul className="grid">
      <AnimatePresence mode="popLayout" initial={false}>
        {movies.map((movie) => (
          <motion.li
            key={movie.id}
            layout
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <MovieCard movie={movie} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

export function MovieGridSkeleton({ count = 12 }) {
  return (
    <ul className="grid" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <li key={i}>
          <MovieCardSkeleton />
        </li>
      ))}
    </ul>
  );
}
