export default function Pill({ href, label, variant = 'dark', className, children, ...rest }) {
  const external = href?.startsWith('http')
  return (
    <a
      className={['pill', `pill--${variant}`, className].filter(Boolean).join(' ')}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
      <span className="pill__label">{label}</span>
    </a>
  )
}
