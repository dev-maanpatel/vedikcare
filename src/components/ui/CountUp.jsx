import { useEffect, useRef } from 'react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

// Counts the number inside a value such as '24 g' or '1 billion' up from 0 the first
// time it scrolls into view. The final text is always rendered first, so screen
// readers, search engines and reduced-motion users get the real value.
export default function CountUp({ value, duration = 1400, className }) {
  const [ref, seen] = useInView({ threshold: 0.4 })
  const reduced = useReducedMotion()
  const text = useRef(null)
  const match = String(value).match(/^([^\d]*)([\d.,]+)(.*)$/)

  useEffect(() => {
    if (!seen || reduced || !match || !text.current) return undefined
    const [, before, digits, after] = match
    const target = parseFloat(digits.replace(/,/g, ''))
    const decimals = (digits.split('.')[1] || '').length
    const node = text.current
    let frame = 0
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      node.textContent = `${before}${(target * eased).toFixed(decimals)}${after}`
      if (t < 1) frame = requestAnimationFrame(tick)
      else node.textContent = value
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      node.textContent = value
    }
    // match is derived from value
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, reduced, value, duration])

  return (
    <strong ref={ref} className={`count-up ${className ?? ''}`.trim()}>
      <span ref={text} aria-hidden="true">
        {value}
      </span>
      <span className="visually-hidden">{value}</span>
    </strong>
  )
}
