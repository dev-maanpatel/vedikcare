import { useEffect } from 'react'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'

// While a panel is open: focus moves into it, Tab cycles inside it, and on close focus
// returns to whatever opened it (the cart button, the menu button…).
export function useFocusTrap(active, containerRef) {
  useEffect(() => {
    const container = containerRef.current
    if (!active || !container) return undefined
    const previous = document.activeElement
    const items = () => [...container.querySelectorAll(FOCUSABLE)].filter((node) => node.tabIndex !== -1 && node.offsetParent !== null)
    // Panels fade in with a visibility transition and can't take focus until it starts,
    // so keep trying for a few frames.
    let frame = 0
    let tries = 0
    const focusFirst = () => {
      items()[0]?.focus({ preventScroll: true })
      if (!container.contains(document.activeElement) && tries++ < 30) frame = requestAnimationFrame(focusFirst)
    }
    frame = requestAnimationFrame(focusFirst)

    const onKey = (event) => {
      if (event.key !== 'Tab') return
      const list = items()
      if (list.length === 0) return
      const first = list[0]
      const last = list[list.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('keydown', onKey)
      if (previous instanceof HTMLElement && document.contains(previous)) previous.focus({ preventScroll: true })
    }
  }, [active, containerRef])
}
