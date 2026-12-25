import { useState } from 'react';
import { imageUrl } from '../../utils/images.js';
import { initials } from '../../utils/format.js';

function Avatar({ person }) {
  const [failed, setFailed] = useState(false);
  if (!person.profilePath || failed) {
    return (
      <span className="cast__avatar cast__avatar--fallback" aria-hidden="true">
        {initials(person.name)}
      </span>
    );
  }
  return (
    <img
      className="cast__avatar"
      src={imageUrl(person.profilePath, 'w185')}
      alt=""
      width="185"
      height="185"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

export default function CastList({ cast }) {
  return (
    <ul className="cast">
      {cast.map((p) => (
        <li key={p.id} className="cast__item">
          <Avatar person={p} />
          <p className="cast__name">{p.name}</p>
          {p.character && <p className="cast__role">{p.character}</p>}
        </li>
      ))}
    </ul>
  );
}
