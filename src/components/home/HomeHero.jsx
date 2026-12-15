import { useRef, useState } from 'react'
import { heroPoints } from '../../data/content'
import { product } from '../../data/product'
import { usePurchase } from '../../hooks/usePurchase'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import Link from '../../router/Link'
import { paths } from '../../router/paths'
import Icon from '../ui/Icon'
import PriceTag from '../ui/PriceTag'
import QuantityStepper from '../ui/QuantityStepper'
import ChocolatePiece from './ChocolatePiece'

const trust = [
  { icon: 'truck', text: 'Free delivery on prepaid' },
  { icon: 'lock', text: 'Secure payment' },
  { icon: 'shield', text: 'FSSAI licensed' },
  { icon: 'leaf', text: '100% vegetarian' },
]

const ingredientsAround = [
  { src: '/assets/ingredients/moringa.webp', name: 'Moringa', className: 'hero__herb--a' },
  { src: '/assets/ingredients/pumpkin.webp', name: 'Pumpkin seed', className: 'hero__herb--b' },
  { src: '/assets/ingredients/pea.webp', name: 'Pea protein', className: 'hero__herb--c' },
]

// Cocoa dust: fixed positions so the layout is the same on every visit.
const dust = Array.from({ length: 18 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  top: `${(index * 53 + 11) % 100}%`,
  size: 3 + (index % 4) * 2,
  delay: `${(index % 6) * -1.3}s`,
  duration: `${9 + (index % 5) * 2}s`,
}))

// The first screen: the real sachet, its price and the buy buttons.
export default function HomeHero() {
  const { addToCart, buyNow } = usePurchase()
  const reduced = useReducedMotion()
  const [quantity, setQuantity] = useState(1)
  const stage = useRef(null)

  // Tilt the pack towards the pointer; written straight to CSS so React does not re-render.
  const onPointerMove = (event) => {
    if (reduced || event.pointerType !== 'mouse' || !stage.current) return
    const box = stage.current.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - 0.5
    const y = (event.clientY - box.top) / box.height - 0.5
    stage.current.style.setProperty('--tilt-x', `${(-y * 10).toFixed(2)}deg`)
    stage.current.style.setProperty('--tilt-y', `${(x * 14).toFixed(2)}deg`)
    stage.current.style.setProperty('--shift-x', `${(x * 18).toFixed(1)}px`)
    stage.current.style.setProperty('--shift-y', `${(y * 14).toFixed(1)}px`)
  }

  const onPointerLeave = () => {
    if (!stage.current) return
    ;['--tilt-x', '--tilt-y', '--shift-x', '--shift-y'].forEach((name) => stage.current.style.removeProperty(name))
  }

  return (
    <section className="hero" aria-labelledby="hero-title" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <div className="hero__dust" aria-hidden="true">
        {dust.map((grain, index) => (
          <i key={index} style={{ left: grain.left, top: grain.top, width: grain.size, height: grain.size, animationDelay: grain.delay, animationDuration: grain.duration }} />
        ))}
      </div>

      <div className="container hero__grid">
        <div className="hero__stage" ref={stage}>
          <div className="hero__halo" aria-hidden="true" />
          <figure className="hero__glass">
            <img src="/assets/hero/glass-shake.webp" alt="A glass of chocolate protein shake, serving suggestion" width="416" height="915" fetchPriority="high" />
            <figcaption>Serving suggestion</figcaption>
          </figure>
          <div className="hero__sachet">
            <img src="/assets/product/sachet-front.webp" alt="VedikCare Protein Powder chocolate sachet, 24 g protein" width="620" height="908" fetchPriority="high" />
            <span className="hero__shadow" aria-hidden="true" />
          </div>
          <ChocolatePiece className="hero__choc hero__choc--a" />
          <ChocolatePiece className="hero__choc hero__choc--b" />
          <ChocolatePiece className="hero__choc hero__choc--c" />
          {ingredientsAround.map((item) => (
            <img key={item.name} className={`hero__herb ${item.className}`} src={item.src} alt="" width="180" height="180" />
          ))}
          <span className="hero__stamp" aria-hidden="true">
            <strong>24g</strong>
            protein
          </span>
        </div>

        <div className="hero__copy">
          <p className="eyebrow">Protein Powder · {product.flavour} Flavour</p>
          <h1 id="hero-title">
            <span className="hero__name">{product.name}</span>
            Ek sachet. <em>Poora swaad.</em>
          </h1>
          <p className="hero__lead">
            24 g protein in every single-serve sachet — with no added sugar, no artificial sweeteners and no fillers.
          </p>

          <ul className="hero__points">
            {heroPoints.map((point) => (
              <li key={point.label}>
                <strong>{point.value}</strong>
                <span>{point.label}</span>
              </li>
            ))}
          </ul>

          <div className="hero__buy">
            <PriceTag size="large" />
            <p className="hero__pack">{product.pack} ({product.netWeight})</p>
            <div className="hero__actions">
              <QuantityStepper value={quantity} onChange={setQuantity} label="Boxes" />
              <button type="button" className="button button--gold" onClick={(event) => addToCart(quantity, event)}>
                <Icon name="bag" size={18} /> Add to cart
              </button>
              <button type="button" className="button button--light" onClick={() => buyNow(quantity)}>
                Buy now
              </button>
            </div>
            <Link to={paths.product} className="hero__details">
              View full product details <Icon name="arrow" size={16} />
            </Link>
          </div>

          <ul className="hero__trust">
            {trust.map((item) => (
              <li key={item.text}>
                <Icon name={item.icon} size={18} />
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
