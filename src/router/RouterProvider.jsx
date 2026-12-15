import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { RouterContext } from './RouterContext'
import { scrollToId } from './scroll'

const readLocation = () => ({
  path: window.location.pathname.replace(/\/+$/, '') || '/',
  hash: window.location.hash.slice(1),
  search: window.location.search,
})

// A small History API router: the store has a handful of fixed pages, so this
// covers everything without adding a routing library.
export function RouterProvider({ children }) {
  const [location, setLocation] = useState(readLocation)
  const [changed, setChanged] = useState(0)

  useEffect(() => {
    const onPop = () => {
      setLocation(readLocation())
      setChanged((count) => count + 1)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback((to, { replace = false } = {}) => {
    const url = new URL(to, window.location.href)
    const samePage = url.pathname === window.location.pathname && url.search === window.location.search

    if (samePage && url.hash) {
      window.history[replace ? 'replaceState' : 'pushState'](null, '', url)
      setLocation(readLocation())
      scrollToId(url.hash.slice(1))
      return
    }

    window.history[replace ? 'replaceState' : 'pushState'](null, '', url)
    setLocation(readLocation())
    setChanged((count) => count + 1)
  }, [])

  // After a page change: jump to the anchor if there is one, otherwise to the top.
  useLayoutEffect(() => {
    if (changed === 0) return
    if (!scrollToId(location.hash, false)) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [changed])

  // A page opened straight from a link with an anchor, e.g. /product#nutrition.
  useEffect(() => {
    if (!location.hash) return undefined
    const timer = window.setTimeout(() => scrollToId(location.hash, false), 120)
    return () => window.clearTimeout(timer)
  }, [])

  const value = useMemo(() => ({ ...location, navigate }), [location, navigate])

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}
