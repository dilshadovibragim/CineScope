import { Bookmark } from 'lucide-react';
import { useWatchlist } from '../../context/WatchlistContext.jsx';

/** Adds/removes a film from the watchlist. `icon` is the small round card button, `pill` is labelled. */
export default function FavoriteButton({ movie, variant = 'icon', className = '' }) {
  const { has, toggle } = useWatchlist();
  const saved = has(movie.id);
  const label = saved ? `Remove “${movie.title}” from watchlist` : `Add “${movie.title}” to watchlist`;

  if (variant === 'pill') {
    return (
      <button
        type="button"
        className={`btn btn--secondary btn--md fav fav--pill${saved ? ' is-saved' : ''} ${className}`.trim()}
        aria-pressed={saved}
        aria-label={label}
        onClick={() => toggle(movie)}
      >
        <Bookmark size={18} aria-hidden="true" fill={saved ? 'currentColor' : 'none'} />
        {saved ? 'In watchlist' : 'Add to watchlist'}
      </button>
    );
  }

  return (
    <button
      type="button"
      className={`fav fav--icon${saved ? ' is-saved' : ''} ${className}`.trim()}
      aria-pressed={saved}
      aria-label={label}
      title={saved ? 'Remove from watchlist' : 'Add to watchlist'}
      onClick={() => toggle(movie)}
    >
      <Bookmark size={17} aria-hidden="true" fill={saved ? 'currentColor' : 'none'} />
    </button>
  );
}
