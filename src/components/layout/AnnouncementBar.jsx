import { useEffect, useState } from 'react'
import { announcements } from '../../data/brand'
import { useReducedMotion } from '../../hooks/useReducedMotion'

// Rotates one short message at a time.
export default function AnnouncementBar() {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return undefined
    const timer = setInterval(() => setIndex((current) => (current + 1) % announcements.length), 4200)
    return () => clearInterval(timer)
  }, [reduced])

  return (
    <div className="announcement" role="region" aria-label="Store announcements">
      <p key={index} className="announcement__text" aria-live="polite">
        {announcements[index]}
      </p>
    </div>
  )
}
