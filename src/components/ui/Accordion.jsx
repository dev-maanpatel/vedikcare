import { useId, useState } from 'react'
import Icon from './Icon'

// A list of questions where one answer is open at a time.
export default function Accordion({ items, initial = null, variant = 'plain' }) {
  const [openId, setOpenId] = useState(initial)
  const base = useId()

  // Up/Down move between questions, Home/End jump to the first or last one.
  const onKeyDown = (event) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
    const triggers = [...event.currentTarget.querySelectorAll('.accordion__trigger')]
    const current = triggers.indexOf(document.activeElement)
    if (current === -1) return
    event.preventDefault()
    const last = triggers.length - 1
    const next = { ArrowDown: Math.min(current + 1, last), ArrowUp: Math.max(current - 1, 0), Home: 0, End: last }[event.key]
    triggers[next].focus()
  }

  return (
    <div className={`accordion accordion--${variant}`} onKeyDown={onKeyDown}>
      {items.map((item) => {
        const open = openId === item.id
        const panelId = `${base}-${item.id}`
        return (
          <div className={`accordion__item ${open ? 'is-open' : ''}`} key={item.id}>
            <h3>
              <button
                type="button"
                className="accordion__trigger"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : item.id)}
              >
                <span>{item.title}</span>
                <Icon name={open ? 'minus' : 'plus'} size={18} />
              </button>
            </h3>
            <div className="accordion__panel" id={panelId} role="region" aria-hidden={!open}>
              <div className="accordion__inner">
                <p>{item.body}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
