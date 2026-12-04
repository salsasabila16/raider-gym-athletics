import { Link } from 'react-router-dom'

const variants = {
  primary:
    'bg-flame text-white shadow-[0_14px_34px_-16px_rgba(20,83,45,0.5)] hover:bg-[#1a6b3a] hover:shadow-[0_18px_40px_-18px_rgba(20,83,45,0.7)]',
  secondary: 'bg-white text-ink hover:bg-cream',
  outline:
    'border border-white/25 bg-transparent text-white hover:border-white/60 hover:bg-white/5',
  outlineDark:
    'border border-ink/15 bg-transparent text-ink hover:border-ink/40 hover:bg-ink/5',
  ghost: 'text-ink hover:bg-ink/5',
}

const sizes = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-sm sm:text-[15px]',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  ...props
}) {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300 active:scale-[0.98] ${variants[variant]} ${sizes[size]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
