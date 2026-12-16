import { useEffect, useRef, useState } from 'react'
import { product } from '../../data/product'
import { usePurchase } from '../../hooks/usePurchase'
import { paths } from '../../router/paths'
import Link from '../../router/Link'
import Icon from '../ui/Icon'
import PriceTag from '../ui/PriceTag'

// The floating purchase bar at the bottom of shopping pages. Where the page has its own
// buy box (home hero, product page) the bar waits until that box has scrolled away,
// so the price and buttons never show twice on one screen.
const BUY_BOX = '.hero__buy, #buybox'
export default function StickyBuyBar() {
  const { addToCart } = usePurchase()
  const [entered, setEntered] = useState(false)
  const [added, setAdded] = useState(false)
  const [hidden, setHidden] = useState(() => typeof document !== 'undefined' && Boolean(document.querySelector(BUY_BOX)))
  const timer = useRef(0)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true))
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer.current)
    }
  }, [])

  useEffect(() => {
    const check = () => {
      const box = document.querySelector(BUY_BOX)
      setHidden(box ? box.getBoundingClientRect().bottom > 0 : false)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('has-buy-bar', entered && !hidden)
    return () => document.documentElement.classList.remove('has-buy-bar')
  }, [entered, hidden])

  const add = (event) => {
    addToCart(1, event)
    setAdded(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <aside className={`buy-bar ${entered ? 'is-in' : ''} ${hidden ? 'is-hidden' : ''}`} aria-label="Quick purchase" aria-hidden={hidden || undefined} inert={hidden || undefined}>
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
        <ul className="buy-bar__perks">
          <li>
            <Icon name="truck" size={16} /> Free delivery on prepaid
          </li>
          <li>
            <Icon name="bag" size={16} /> Cash on delivery available
          </li>
        </ul>
        <button type="button" className={`button button--gold buy-bar__button ${added ? 'is-done' : ''}`} onClick={add}>
          <span aria-live="polite">{added ? 'Added ✓' : 'Add to cart'}</span>
        </button>
      </div>
    </aside>
  )
}
