import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// New page: start at the top. Links with a #hash scroll to that section.
export default function ScrollToTop() {
  const { pathname, hash, search } = useLocation()
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 80)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, search])
  return null
}
