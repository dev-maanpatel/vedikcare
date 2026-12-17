import { useEffect } from 'react'

// Several overlays can be open at once (menu, search, cart, photo viewer), so locks are
// counted: the page scrolls again only when the last one closes. The scrollbar's width is
// padded back in, so the page does not jump sideways on desktop.
let locks = 0
let saved = null

export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return undefined
    if (locks === 0) {
      const { body, documentElement } = document
      const scrollbar = window.innerWidth - documentElement.clientWidth
      saved = { overflow: body.style.overflow, paddingRight: body.style.paddingRight }
      body.style.overflow = 'hidden'
      if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
    }
    locks += 1
    return () => {
      locks -= 1
      if (locks === 0 && saved) {
        document.body.style.overflow = saved.overflow
        document.body.style.paddingRight = saved.paddingRight
        saved = null
      }
    }
  }, [locked])
}
