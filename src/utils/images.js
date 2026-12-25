/** TMDB image URL = base + size + file path (see "Image basics" in the TMDB docs). */
const IMAGE_BASE = 'https://image.tmdb.org/t/p/';

export const imageUrl = (path, size) => (path ? `${IMAGE_BASE}${size}${path}` : '');

/** Responsive poster candidates (supported poster sizes: w185, w342, w500, w780). */
export function posterSrcSet(path) {
  if (!path) return undefined;
  return [185, 342, 500].map((w) => `${imageUrl(path, `w${w}`)} ${w}w`).join(', ');
}

/** Responsive backdrop candidates (supported backdrop sizes: w300, w780, w1280). */
export function backdropSrcSet(path) {
  if (!path) return undefined;
  return [780, 1280].map((w) => `${imageUrl(path, `w${w}`)} ${w}w`).join(', ');
}
