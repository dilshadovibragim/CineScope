import { useState } from 'react';
import { X } from 'lucide-react';
import { IS_DEMO } from '../../services/movieApi.js';

/** Shown only in demo mode so nobody mistakes the placeholder films for real data. */
export default function DemoBanner() {
  const [hidden, setHidden] = useState(() => {
    try {
      return sessionStorage.getItem('cinescope:demo-banner') === 'hidden';
    } catch {
      return false;
    }
  });
  if (!IS_DEMO || hidden) return null;

  const dismiss = () => {
    setHidden(true);
    try {
      sessionStorage.setItem('cinescope:demo-banner', 'hidden');
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="demo-banner" role="note">
      <p>
        <strong>Demo mode.</strong> You are looking at fictional placeholder films, not real movie data. Add a TMDB key
        (see the README) to browse the real catalogue.
      </p>
      <button type="button" className="demo-banner__close" onClick={dismiss} aria-label="Dismiss demo notice">
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
