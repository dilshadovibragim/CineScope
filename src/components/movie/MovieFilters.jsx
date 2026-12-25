import { X } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { SORT_OPTIONS } from '../../utils/constants.js';

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: CURRENT_YEAR + 1 - 1950 + 1 }, (_, i) => CURRENT_YEAR + 1 - i);

/** Genre / year / sort selectors. Fully controlled: the parent owns the values (they live in the URL). */
export default function MovieFilters({ genres, genre, year, sort, onChange, onClear, canClear, searching }) {
  return (
    <div className="filters">
      <div className="field">
        <label htmlFor="f-genre">Genre</label>
        <select id="f-genre" value={genre} onChange={(e) => onChange('genre', e.target.value)}>
          <option value="">All genres</option>
          {/* Keeps the select consistent with the URL while the genre list is still loading. */}
          {genre && !genres.some((g) => String(g.id) === String(genre)) && <option value={genre}>Loading…</option>}
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-year">Release year</label>
        <select id="f-year" value={year} onChange={(e) => onChange('year', e.target.value)}>
          <option value="">Any year</option>
          {YEARS.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-sort">Sort by</label>
        <select id="f-sort" value={sort} onChange={(e) => onChange('sort', e.target.value)}>
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      {canClear && (
        <Button variant="ghost" size="md" onClick={onClear} className="filters__clear">
          <X size={16} aria-hidden="true" /> Clear
        </Button>
      )}
      {searching && <p className="filters__note">While searching, genre and sorting apply to the results loaded so far.</p>}
    </div>
  );
}
