import { useEffect, useRef } from 'react'

// Writes how far a tall section has been scrolled (0 to 1) into a ref, so
// animations can read it every frame without re-rendering React.
export function useScrollProgress() {
  const sectionRef = useRef(null)
  const progressRef = useRef(0)

  useEffect(() => {
    const update = () => {
      const node = sectionRef.current
      if (!node) return
      const { top, height } = node.getBoundingClientRect()
      const range = height - window.innerHeight
      progressRef.current = range > 0 ? Math.min(1, Math.max(0, -top / range)) : 0
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return { sectionRef, progressRef }
}
