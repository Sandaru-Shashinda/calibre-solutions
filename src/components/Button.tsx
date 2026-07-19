import { type ReactNode, type ButtonHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  size?: Size
  showArrow?: boolean
  className?: string
}

interface ButtonAsLink extends BaseProps {
  to: string
  href?: never
}

interface ButtonAsAnchor extends BaseProps {
  href: string
  to?: never
}

interface ButtonAsButton extends BaseProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  to?: never
  href?: never
}

type ButtonProps = ButtonAsLink | ButtonAsAnchor | ButtonAsButton

const variantStyles: Record<Variant, string> = {
  primary:
    'bg-gold-500 text-navy-950 hover:bg-gold-400 shadow-soft hover:shadow-glow',
  secondary:
    'bg-navy-800 text-white hover:bg-navy-700 shadow-soft hover:shadow-lifted',
  ghost:
    'bg-transparent text-navy-800 border border-navy-200 hover:border-navy-800 hover:bg-navy-50',
}

const sizeStyles: Record<Size, string> = {
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

const baseStyles =
  'group inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 ease-out hover:-translate-y-0.5 focus-visible:-translate-y-0.5 disabled:opacity-60 disabled:pointer-events-none disabled:translate-y-0'

/**
 * Polymorphic CTA button — renders a router Link, an anchor, or a native
 * button depending on which of `to` / `href` / onClick-style props are passed.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  showArrow = false,
  className = '',
  to,
  href,
  ...rest
}: ButtonProps) {
  const classes = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`

  const content = (
    <>
      {children}
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    )
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  )
}
