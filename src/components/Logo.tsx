import { Link } from 'react-router-dom'
import { companyInfo } from '../data/company'

interface LogoProps {
  dark?: boolean
}

/**
 * Brand mark used in the Navbar and Footer. The source PNG bakes in a dark
 * wordmark that is unreadable on dark backgrounds, so on the footer we clip the
 * image to the arch mark only and set the full company name in type ourselves.
 */
export function Logo({ dark = false }: LogoProps) {
  return (
    <Link to="/" className="flex items-center gap-3 shrink-0" aria-label={`${companyInfo.name} home`}>
      {dark ? (
        <>
          {/*
            Window onto the three-arch mark only: the source PNG is 386x253 with
            the mark at x 48-342 / y 40-193 and the baked-in wordmark at y 207-215.
            Scaling the image to 85px wide and offsetting it crops away the
            surrounding padding and that unreadable wordmark.
          */}
          <span className="block h-9 w-[66px] shrink-0 overflow-hidden">
            <img
              src="/calibre-logo.png"
              alt=""
              className="-ml-[10px] -mt-[8px] block w-[85px] max-w-none"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-extrabold tracking-tight text-white">
              CALIBRE
            </span>
            <span className="mt-0.5 text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-gold-400">
              Software Solutions
            </span>
          </span>
        </>
      ) : (
        <img src="/calibre-logo.png" alt={companyInfo.name} className="h-10 w-auto" />
      )}
    </Link>
  )
}
