import { useEffect, useState } from 'react'
import { scrollToId } from '../../router/scroll'

// The product page's in-page menu; highlights the section on screen.
export default function SectionNav({ items }) {
  const [current, setCurrent] = useState(items[0].id)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setCurrent(visible[0].target.id)
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    items.forEach((item) => {
      const node = document.getElementById(item.id)
      if (node) observer.observe(node)
    })
    return () => observer.disconnect()
  }, [items])

  const go = (event, id) => {
    event.preventDefault()
    window.history.replaceState(null, '', `#${id}`)
    scrollToId(id)
  }

  return (
    <nav className="section-nav" aria-label="On this page">
      <ul className="container">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className={current === item.id ? 'is-current' : ''} aria-current={current === item.id ? 'true' : undefined} onClick={(event) => go(event, item.id)}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
