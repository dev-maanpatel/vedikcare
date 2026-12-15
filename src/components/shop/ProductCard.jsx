import { useRef, useState } from 'react'
import { brand } from '../../data/brand'
import { discountPercent, product } from '../../data/product'
import { usePurchase } from '../../hooks/usePurchase'
import Link from '../../router/Link'
import { paths } from '../../router/paths'
import Icon from '../ui/Icon'
import PriceTag from '../ui/PriceTag'
import Reveal from '../ui/Reveal'

// The chocolate box, the one product in stock.
export function ProductCard({ delay = 0 }) {
  const { addToCart } = usePurchase()
  const [added, setAdded] = useState(false)
  const timer = useRef(0)

  const add = (event) => {
    addToCart(1, event)
    setAdded(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <Reveal as="li" className="product-card" delay={delay}>
      <Link to={paths.product} className="product-card__media" aria-label={`${product.name}, ${product.flavour} flavour`}>
        <span className="product-card__badge">{discountPercent}% OFF</span>
        <img src="/assets/product/sachet-front.webp" alt="" width="620" height="908" loading="lazy" />
      </Link>
      <div className="product-card__body">
        <p className="product-card__flavour">{product.flavour} flavour · In stock</p>
        <h3>
          <Link to={paths.product}>{product.name}</Link>
        </h3>
        <p className="product-card__pack">{product.pack} · 24 g protein per sachet</p>
        <PriceTag size="small" />
        <div className="product-card__actions">
          <button type="button" className={`button button--primary ${added ? 'is-done' : ''}`} onClick={add}>
            <Icon name="bag" size={18} />
            <span aria-live="polite">{added ? 'Added ✓' : 'Add to cart'}</span>
          </button>
          <Link to={paths.product} className="button button--ghost">
            View details
          </Link>
        </div>
      </div>
    </Reveal>
  )
}

// A flavour that is announced but not on sale yet.
export function ComingSoonCard({ item, delay = 0 }) {
  return (
    <Reveal as="li" className="product-card product-card--soon" delay={delay}>
      <div className="product-card__media">
        <span className="product-card__badge product-card__badge--soon">Coming soon</span>
        <img src={item.image} alt={item.alt} width="460" height="307" loading="lazy" />
      </div>
      <div className="product-card__body">
        <p className="product-card__flavour">Out of stock right now</p>
        <h3>{item.name}</h3>
        <p className="product-card__pack">Box of 28 sachets × 36 g</p>
        <p className="product-card__text">{item.text}</p>
        <a className="button button--ghost" href={`mailto:${brand.email}?subject=${encodeURIComponent(`Notify me: ${item.name}`)}`}>
          Notify me by email
        </a>
      </div>
    </Reveal>
  )
}
