/** Shimmering placeholder block. Size it with CSS (className) or inline style. */
export default function Skeleton({ className = '', style }) {
  return <div className={`skeleton ${className}`.trim()} style={style} aria-hidden="true" />;
}
