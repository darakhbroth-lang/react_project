const VARIANTS = {
  primary: 'bg-ink text-parchment-50 hover:bg-ink-700',
  secondary: 'border border-ink/20 text-ink hover:border-ink bg-transparent',
  ghost: 'text-ink hover:bg-ink/5 bg-transparent',
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  as: Component = 'button',
  ...props
}) {
  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 text-sm tracking-wide transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
