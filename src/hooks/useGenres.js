import useAsync from './useAsync.js';
import { getGenres } from '../services/movieApi.js';

/** Genre list (id + name). Cached by the service layer, so calling it in many places is cheap. */
export default function useGenres() {
  return useAsync((signal) => getGenres({ signal }), []);
}
