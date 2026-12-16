import { useEffect, useRef, useState } from 'react'
import { ingredientHighlights, ingredients, probiotic } from '../../data/content'
import { product } from '../../data/product'
import { useInView } from '../../hooks/useInView'
import { usePurchase } from '../../hooks/usePurchase'
import { formatPrice } from '../../utils/format'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

// The eight ingredients plus the probiotic, as one list for the orbit.
const items = [
  ...ingredients,
  { image: null, kind: 'Probiotic', name: probiotic.name, text: probiotic.text, badge: probiotic.badge },
]

const AUTO_MS = 3800

// Ingredients as an orbit: the sachet in the middle, every ingredient around it.
// Choosing one shows it in the panel beside the orbit. Until the visitor picks one
// themselves, the orbit steps through them slowly (never with reduced motion).
export default function Ingredients() {
  const { addToCart } = usePurchase()
  const [active, setActive] = useState(0)
  const [touched, setTouched] = useState(false)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  const [orbitRef, inView] = useInView({ threshold: 0.3, rootMargin: '0px' })
  const timer = useRef(0)

  useEffect(() => {
    if (touched || paused || reduced || !inView) return undefined
    timer.current = window.setInterval(() => setActive((index) => (index + 1) % items.length), AUTO_MS)
    return () => window.clearInterval(timer.current)
  }, [touched, paused, reduced, inView])

  const choose = (index) => {
    setTouched(true)
    setActive(index)
  }

  // An ingredient clicked in the hero orbit opens here.
  useEffect(() => {
    const open = (event) => choose(event.detail)
    window.addEventListener('vedikcare:ingredient', open)
    return () => window.removeEventListener('vedikcare:ingredient', open)
  }, [])

  // Arrow keys move between the tiles, like a tab list.
  const onKeyDown = (event) => {
    const step = { ArrowRight: 1, ArrowDown: 3, ArrowLeft: -1, ArrowUp: -3 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (active + step + items.length) % items.length
    choose(next)
    event.currentTarget.querySelectorAll('.picker__tile')[next]?.focus()
  }

  const item = items[active]

  return (
    <section className="section section--peach ingredients-section leaf-decor leaf-decor--left" id="ingredients" aria-labelledby="inside-title">
      <div className="container">
        <SectionHeading
          eyebrow="What’s inside"
          title="Proteins, herbs *& probiotics.*"
          text="A powerful blend of plant and dairy proteins, traditional Indian botanicals and a probiotic — sweetened naturally with monk fruit."
          id="inside-title"
        />

        <div className="inside" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
          <div className="picker" ref={orbitRef}>
            <div className="picker__grid" role="tablist" aria-label="Ingredients" onKeyDown={onKeyDown}>
              {items.map((entry, index) => (
                <button
                  key={entry.name}
                  type="button"
                  role="tab"
                  id={`ingredient-tab-${index}`}
                  aria-selected={index === active}
                  aria-controls="ingredient-panel"
                  tabIndex={index === active ? 0 : -1}
                  className={`picker__tile ${index === active ? 'is-active' : ''}`}
                  onClick={() => choose(index)}
                  onFocus={() => setPaused(true)}
                  onBlur={() => setPaused(false)}
                >
                  {entry.image ? <img src={entry.image} alt="" width="180" height="180" loading="lazy" /> : <span className="orbit__badge">{entry.badge}</span>}
                  <span className="picker__name">{entry.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div
            className="inside__panel"
            id="ingredient-panel"
            role="tabpanel"
            aria-labelledby={`ingredient-tab-${active}`}
            aria-live={touched ? 'polite' : 'off'}
          >
            <div className="inside__card" key={item.name}>
              <div className="inside__body">
                <p className="inside__count">
                  <span>{String(active + 1).padStart(2, '0')}</span> / {String(items.length).padStart(2, '0')}
                </p>
                <p className="inside__kind">{item.kind}</p>
                <h3>{item.name}</h3>
                <p className="inside__text">{item.text}</p>
              </div>
              <div className="inside__visual">
                {item.image ? <img src={item.image} alt="" width="180" height="180" /> : <span className="orbit__badge orbit__badge--large">{item.badge}</span>}
              </div>
              <div className="inside__foot">
                <p>
                  In every sachet of <strong>{product.name}</strong>
                  <span>
                    {formatPrice(product.price)} · box of 28
                  </span>
                </p>
                <button type="button" className="button button--primary" onClick={(event) => addToCart(1, event)}>
                  <Icon name="bag" size={16} /> Add to cart
                </button>
              </div>
            </div>
            <div className="inside__nav">
              <button
                type="button"
                className="inside__arrow"
                aria-label={`Previous ingredient: ${items[(active - 1 + items.length) % items.length].name}`}
                onClick={() => choose((active - 1 + items.length) % items.length)}
              >
                <Icon name="left" size={20} />
              </button>
              <div className="inside__progress" aria-hidden="true">
                {items.map((entry, index) => (
                  <i key={entry.name} className={index === active ? 'is-active' : ''} />
                ))}
              </div>
              <button
                type="button"
                className="inside__arrow"
                aria-label={`Next ingredient: ${items[(active + 1) % items.length].name}`}
                onClick={() => choose((active + 1) % items.length)}
              >
                <Icon name="right" size={20} />
              </button>
            </div>
          </div>
        </div>

        <Reveal as="ul" className="pills">
          {ingredientHighlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
