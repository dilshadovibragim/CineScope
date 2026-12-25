import { useState } from 'react';
import { Film } from 'lucide-react';
import { imageUrl, posterSrcSet } from '../../utils/images.js';

/**
 * Poster with a designed fallback (missing path, failed download, or demo film).
 * Fixed 2:3 box via CSS so nothing jumps while images load.
 */
export default function PosterImage({ movie, sizes = '(min-width: 1024px) 200px, 45vw', priority = false }) {
  const [failed, setFailed] = useState(false);
  const path = movie.posterPath;

  if (!path || failed) {
    return (
      <div className="poster poster--fallback" style={{ '--hue': movie.hue ?? 0 }} role="img" aria-label={`No poster available for ${movie.title}`}>
        <Film size={26} aria-hidden="true" />
        <span className="poster__title" aria-hidden="true">
          {movie.title}
        </span>
      </div>
    );
  }

  return (
    <img
      className="poster"
      src={imageUrl(path, 'w342')}
      srcSet={posterSrcSet(path)}
      sizes={sizes}
      alt={`Poster of ${movie.title}`}
      width="342"
      height="513"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
