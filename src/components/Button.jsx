import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 font-semibold tracking-tight transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:opacity-50 disabled:pointer-events-none'

const variants = {
  primary:
    'rounded-full bg-violet-600 px-6 py-3 text-sm text-white shadow-sm hover:bg-violet-700 hover:shadow-md hover:scale-[1.02] active:scale-[0.98]',
  secondary:
    'rounded-full border border-zinc-200 bg-white px-6 py-3 text-sm text-zinc-900 hover:border-violet-300 hover:text-violet-700',
  ghost:
    'rounded-full px-4 py-2 text-sm text-zinc-600 hover:text-violet-600',
  dark: 'rounded-full bg-zinc-900 px-5 py-2.5 text-xs uppercase tracking-wide text-white hover:bg-zinc-800',
  outlineLight:
    'rounded-full border border-white/40 px-6 py-3 text-sm text-white hover:bg-white/10',
}

export function Button({
  variant = 'primary',
  className = '',
  href,
  to,
  type = 'button',
  children,
  ...rest
}) {
  const cls = `${base} ${variants[variant] ?? variants.primary} ${className}`

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={cls} {...rest}>
      {children}
    </button>
  )
}
