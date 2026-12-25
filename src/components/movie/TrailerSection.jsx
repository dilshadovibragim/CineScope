import { useState } from 'react';
import { Play } from 'lucide-react';
import BackdropImage from './BackdropImage.jsx';

/**
 * Click-to-load trailer. The YouTube player (and its cookies/scripts) only loads after the visitor
 * presses play, which keeps the page fast and respects privacy (youtube-nocookie domain).
 */
export default function TrailerSection({ movie, trailer }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="trailer">
      {playing ? (
        <iframe
          className="trailer__frame"
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(trailer.key)}?autoplay=1&rel=0`}
          title={`${movie.title}: ${trailer.name}`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" className="trailer__poster" onClick={() => setPlaying(true)} aria-label={`Play trailer: ${trailer.name}`}>
          <BackdropImage movie={movie} />
          <span className="trailer__play">
            <Play size={28} aria-hidden="true" fill="currentColor" />
          </span>
          <span className="trailer__label">{trailer.name}</span>
        </button>
      )}
    </div>
  );
}
