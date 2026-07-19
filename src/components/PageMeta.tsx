import { useEffect } from 'react'

interface PageMetaProps {
  title: string
  description: string
}

/** Sets the document title and meta description for the current route. */
export function PageMeta({ title, description }: PageMetaProps) {
  useEffect(() => {
    document.title = title

    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', description)
  }, [title, description])

  return null
}
