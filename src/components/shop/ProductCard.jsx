import { useRef, useState } from 'react'
import { brand, whatsappHref } from '../../data/brand'
import { discountPercent, product } from '../../data/product'
import { usePurchase } from '../../hooks/usePurchase'
import { useTilt } from '../../hooks/useTilt'
import Link from '../../router/Link'
import { paths } from '../../router/paths'
import { WhatsAppIcon } from '../layout/WhatsAppButton'
import Icon from '../ui/Icon'
import PriceTag from '../ui/PriceTag'
import Reveal from '../ui/Reveal'

// Card photos: the 720 px file for phones, the 1200 px one for sharp, wide screens.
const CARD_SIZES = '(min-width: 960px) 32vw, (min-width: 560px) 48vw, 84vw'
const srcSet = (src) => `${src} 720w, ${src.replace('-720.', '-1200.')} 1200w`
const CHOCOLATE = '/assets/product/chocolate-box-and-sachet-720.webp'

// The chocolate box, the one product in stock.
export function ProductCard({ delay = 0 }) {
  const { addToCart } = usePurchase()
  const tilt = useTilt()
  const [added, setAdded] = useState(false)
  const timer = useRef(0)

  const add = (event) => {
    addToCart(1, event)
    setAdded(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <Reveal as="li" className="product-card" delay={delay} {...tilt}>
      <Link to={paths.product} className="product-card__media" aria-label={`${product.name}, ${product.flavour} flavour`}>
        <span className="product-card__badge">{discountPercent}% OFF</span>
        <img src={CHOCOLATE} srcSet={srcSet(CHOCOLATE)} sizes={CARD_SIZES} alt="" width="460" height="307" loading="lazy" />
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
  const tilt = useTilt()
  return (
    <Reveal as="li" className="product-card product-card--soon" delay={delay} {...tilt}>
      <div className="product-card__media">
        <span className="product-card__badge product-card__badge--soon">Coming soon</span>
        <img src={item.image} srcSet={srcSet(item.image)} sizes={CARD_SIZES} alt={item.alt} width="460" height="307" loading="lazy" />
      </div>
      <div className="product-card__body">
        <p className="product-card__flavour">Out of stock right now</p>
        <h3>{item.name}</h3>
        <p className="product-card__pack">Box of 28 sachets × 36 g</p>
        <p className="product-card__text">{item.text}</p>
        <div className="product-card__notify">
          <a
            className="button button--whatsapp"
            href={whatsappHref(`Hi ${brand.name}, please notify me when the ${item.name} protein powder is available.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={18} /> Notify me on WhatsApp
          </a>
          <a className="product-card__email" href={`mailto:${brand.email}?subject=${encodeURIComponent(`Notify me: ${item.name}`)}`}>
            or by email
          </a>
        </div>
      </div>
    </Reveal>
  )
}
