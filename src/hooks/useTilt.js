import { useCallback } from 'react'
import { useReducedMotion } from './useReducedMotion'

// Pointer handlers that tilt an element towards the mouse (by up to `max` degrees),
// written straight to CSS variables (--rx, --ry) so React does not re-render.
// Mouse only: touch scrolling never tilts, and reduced motion turns it off.
export function useTilt(max = 6) {
  const reduced = useReducedMotion()

  const onPointerMove = useCallback(
    (event) => {
      if (reduced || event.pointerType !== 'mouse') return
      const node = event.currentTarget
      const box = node.getBoundingClientRect()
      const x = (event.clientX - box.left) / box.width - 0.5
      const y = (event.clientY - box.top) / box.height - 0.5
      node.classList.add('is-tilting')
      node.style.setProperty('--rx', `${(-y * max).toFixed(2)}deg`)
      node.style.setProperty('--ry', `${(x * max).toFixed(2)}deg`)
    },
    [reduced, max],
  )

  const onPointerLeave = useCallback((event) => {
    const node = event.currentTarget
    node.classList.remove('is-tilting')
    node.style.removeProperty('--rx')
    node.style.removeProperty('--ry')
  }, [])

  return { onPointerMove, onPointerLeave }
}
