import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    // Disable browser scroll restoration (back/forward) so it doesn't keep
    // the previous scroll position.
    if (typeof window === 'undefined') return
    if (!('scrollRestoration' in window.history)) return
    window.history.scrollRestoration = 'manual'
  }, [])

  useEffect(() => {
    // Only trigger on path change (not on hash/query).
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

