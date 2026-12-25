import { Link } from 'react-router-dom';
import { Baby, Clapperboard, Compass, Film, Ghost, Globe, Heart, History, Laugh, Music, Rocket, Skull, Swords, Tv } from 'lucide-react';
import ErrorState from '../ui/ErrorState.jsx';
import Skeleton from '../ui/Skeleton.jsx';
import useGenres from '../../hooks/useGenres.js';

const ICONS = {
  Action: Swords,
  Adventure: Compass,
  Animation: Film,
  Comedy: Laugh,
  Crime: Skull,
  Documentary: Globe,
  Drama: Clapperboard,
  Family: Baby,
  Fantasy: Compass,
  History,
  Horror: Ghost,
  Music,
  Mystery: Ghost,
  Romance: Heart,
  'Science Fiction': Rocket,
  'TV Movie': Tv,
  Thriller: Skull,
  War: Swords,
  Western: Compass,
};

export default function GenreGrid() {
  const { data, loading, error, reload } = useGenres();

  if (loading) {
    return (
      <ul className="genres" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <li key={i}>
            <Skeleton className="genre skeleton--genre" />
          </li>
        ))}
      </ul>
    );
  }
  if (error) return <ErrorState compact title="Couldn’t load genres" message={error.message} onRetry={reload} />;

  return (
    <ul className="genres">
      {data.map((g) => {
        const Icon = ICONS[g.name] ?? Film;
        return (
          <li key={g.id}>
            <Link to={`/movies?genre=${g.id}`} className="genre">
              <Icon size={20} aria-hidden="true" />
              <span>{g.name}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
