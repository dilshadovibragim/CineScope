import { AlertTriangle, RotateCcw } from 'lucide-react';
import Button from './Button.jsx';

export default function ErrorState({ title = 'Something went wrong', message, onRetry, children, compact = false, level = 2 }) {
  const Heading = `h${level}`;
  return (
    <div className={`state state--error${compact ? ' state--compact' : ''}`} role="alert">
      <AlertTriangle size={compact ? 22 : 30} aria-hidden="true" className="state__icon" />
      <Heading className="state__title">{title}</Heading>
      {message && <p className="state__text">{message}</p>}
      <div className="state__actions">
        {onRetry && (
          <Button variant="secondary" size="sm" onClick={onRetry}>
            <RotateCcw size={16} aria-hidden="true" /> Try again
          </Button>
        )}
        {children}
      </div>
    </div>
  );
}
