import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

/** Search box that sends people to /movies?q=... (the movies page does the actual searching). */
export default function SearchBar({ variant = 'default', placeholder = 'Search movies by title', id = 'search' }) {
  const [value, setValue] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const q = value.trim();
    navigate(q ? `/movies?q=${encodeURIComponent(q)}` : '/movies');
    setValue('');
  };

  return (
    <form className={`searchbar searchbar--${variant}`} role="search" onSubmit={submit}>
      <label htmlFor={id} className="sr-only">
        Search movies
      </label>
      <Search size={18} aria-hidden="true" className="searchbar__icon" />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        enterKeyHint="search"
      />
      <button type="submit" className="searchbar__btn">
        Search
      </button>
    </form>
  );
}
