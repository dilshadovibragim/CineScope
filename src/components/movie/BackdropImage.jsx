import { useState } from 'react';
import { backdropSrcSet, imageUrl } from '../../utils/images.js';

/** Wide cinematic image. Falls back to a tinted gradient when there is no backdrop. */
export default function BackdropImage({ movie, priority = false, className = '' }) {
  const [failed, setFailed] = useState(false);
  const path = movie.backdropPath;

  if (!path || failed) {
    return <div className={`backdrop backdrop--fallback ${className}`.trim()} style={{ '--hue': movie.hue ?? 0 }} aria-hidden="true" />;
  }
  return (
    <img
      className={`backdrop ${className}`.trim()}
      src={imageUrl(path, 'w1280')}
      srcSet={backdropSrcSet(path)}
      sizes="100vw"
      alt=""
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
