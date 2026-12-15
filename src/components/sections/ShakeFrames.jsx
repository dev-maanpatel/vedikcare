import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const FRAME_COUNT = 46
const frameSrc = (index) => `/assets/howto/frames/how_${String(index).padStart(2, '0')}.webp`

// Milk turning into a chocolate shake, played frame by frame as the section scrolls past.
export default function ShakeFrames() {
  const wrap = useRef(null)
  const image = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return undefined
    const node = wrap.current
    if (!node) return undefined

    // Warm the cache so frames swap without a flash.
    const preload = Array.from({ length: FRAME_COUNT }, (_, index) => {
      const frame = new Image()
      frame.src = frameSrc(index)
      return frame
    })

    let current = -1
    let ticking = false
    const update = () => {
      ticking = false
      const box = node.getBoundingClientRect()
      const travel = window.innerHeight + box.height
      const progress = Math.min(1, Math.max(0, (window.innerHeight - box.top) / travel))
      const index = Math.min(FRAME_COUNT - 1, Math.floor(progress * 1.25 * FRAME_COUNT))
      if (index !== current && image.current) {
        current = index
        image.current.src = frameSrc(index)
      }
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      preload.length = 0
    }
  }, [reduced])

  return (
    <figure className="frames" ref={wrap}>
      <img ref={image} src={frameSrc(reduced ? FRAME_COUNT - 1 : 0)} alt="Milk being mixed into a chocolate protein shake" width="416" height="915" loading="lazy" />
      <figcaption>Serving suggestion · 1 sachet in 200 ml milk</figcaption>
    </figure>
  )
}
