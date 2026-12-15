import { useEffect, useRef, useState } from 'react'
import { product } from '../../data/product'
import { usePurchase } from '../../hooks/usePurchase'
import { paths } from '../../router/paths'
import Link from '../../router/Link'
import PriceTag from '../ui/PriceTag'

// The floating purchase bar: always at the bottom of the screen on shopping pages.
export default function StickyBuyBar() {
  const { addToCart } = usePurchase()
  const [entered, setEntered] = useState(false)
  const [added, setAdded] = useState(false)
  const timer = useRef(0)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true))
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer.current)
    }
  }, [])

  const add = (event) => {
    addToCart(1, event)
    setAdded(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <aside className={`buy-bar ${entered ? 'is-in' : ''}`} aria-label="Quick purchase">
      <div className="buy-bar__inner">
        <Link to={paths.product} className="buy-bar__thumb" aria-label={`View ${product.name}`}>
          <img src="/assets/product/sachet-front.webp" alt="" width="44" height="64" />
        </Link>
        <div className="buy-bar__info">
          <p className="buy-bar__name">
            {product.name} <span>| {product.flavour} Flavour</span>
          </p>
          <PriceTag size="small" />
        </div>
        <button type="button" className={`button button--gold buy-bar__button ${added ? 'is-done' : ''}`} onClick={add}>
          <span aria-live="polite">{added ? 'Added ✓' : 'Add to cart'}</span>
        </button>
      </div>
    </aside>
  )
}
