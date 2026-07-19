import { Button } from '../components/Button'
import { PageMeta } from '../components/PageMeta'

export default function NotFound() {
  return (
    <>
      <PageMeta title="Page Not Found — Calibre Software Solutions" description="The page you're looking for doesn't exist." />
      <section className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 text-center">
        <span className="font-display text-6xl font-extrabold text-navy-200">404</span>
        <h1 className="text-3xl text-navy-950">Page not found</h1>
        <p className="max-w-md text-navy-600">
          The page you're looking for doesn't exist or may have moved. Let's get you back on track.
        </p>
        <Button to="/" showArrow>
          Back to Home
        </Button>
      </section>
    </>
  )
}
