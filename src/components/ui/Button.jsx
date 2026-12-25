/** One button for the whole app. `as` lets it render a router <Link> or an <a>. */
export default function Button({ as: Tag = 'button', variant = 'primary', size = 'md', className = '', children, ...props }) {
  const typeProps = Tag === 'button' ? { type: props.type ?? 'button' } : {};
  return (
    <Tag className={`btn btn--${variant} btn--${size} ${className}`.trim()} {...props} {...typeProps}>
      {children}
    </Tag>
  );
}
