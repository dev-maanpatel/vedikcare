import { useId, useState } from 'react'
import Icon from './Icon'

// A list of questions where one answer is open at a time.
export default function Accordion({ items, initial = null, variant = 'plain' }) {
  const [openId, setOpenId] = useState(initial)
  const base = useId()

  return (
    <div className={`accordion accordion--${variant}`}>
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
