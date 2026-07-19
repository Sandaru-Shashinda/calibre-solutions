import { Link } from 'react-router-dom'

interface LogoProps {
  dark?: boolean
}

/**
 * Brand mark used in the Navbar and Footer. The source PNG bakes in a dark
 * wordmark, so on dark backgrounds (the footer) we crop to just the icon
 * mark and render the "Calibre" text ourselves in a legible color.
 */
export function Logo({ dark = false }: LogoProps) {
  return (
    <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="Calibre Software Solutions home">
      {dark ? (
        <>
          <span className="h-9 w-9 overflow-hidden shrink-0">
            <img
              src="/calibre-logo.png"
              alt=""
              className="h-[130%] w-[130%] max-w-none object-cover object-top"
            />
          </span>
          <span className="text-lg font-display font-extrabold tracking-tight text-white">Calibre</span>
        </>
      ) : (
        <img src="/calibre-logo.png" alt="Calibre Software Solutions" className="h-10 w-auto" />
      )}
    </Link>
  )
}
