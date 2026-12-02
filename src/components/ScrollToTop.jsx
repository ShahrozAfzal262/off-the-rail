import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

// New page: start at the top. Links with a #hash scroll to that section.
// Layout effect: the jump happens before the page-change animation takes its
// snapshot, so the flying shirt lands in the right place.
export default function ScrollToTop() {
  const { pathname, hash, search } = useLocation()
  useLayoutEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 80)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, search])
  return null
}
