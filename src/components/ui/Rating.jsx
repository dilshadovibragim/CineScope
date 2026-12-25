import { Star } from 'lucide-react';
import { formatRating } from '../../utils/format.js';

/** Star + score. Renders nothing when a film has no rating yet (e.g. unreleased). */
export default function Rating({ value, votes, className = '' }) {
  const text = formatRating(value);
  if (!text || (votes !== undefined && votes === 0)) return null;
  return (
    <span className={`rating ${className}`.trim()} aria-label={`Rated ${text} out of 10`}>
      <Star size={13} aria-hidden="true" fill="currentColor" />
      <span aria-hidden="true">{text}</span>
    </span>
  );
}
