import { useEffect } from 'react'

export function useEscape(active, onEscape) {
  useEffect(() => {
    if (!active) return undefined
    const handle = (event) => {
      if (event.key === 'Escape') onEscape()
    }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [active, onEscape])
}
