export default function EmptyState({ icon: Icon, title, message, children, level = 2 }) {
  const Heading = `h${level}`;
  return (
    <div className="state">
      {Icon && <Icon size={34} aria-hidden="true" className="state__icon" />}
      <Heading className="state__title">{title}</Heading>
      {message && <p className="state__text">{message}</p>}
      {children && <div className="state__actions">{children}</div>}
    </div>
  );
}
