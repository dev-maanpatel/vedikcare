import { useState } from 'react'
import { heroPoints } from '../../data/content'
import { product } from '../../data/product'
import { usePurchase } from '../../hooks/usePurchase'
import Link from '../../router/Link'
import { paths } from '../../router/paths'
import CountUp from '../ui/CountUp'
import Icon from '../ui/Icon'
import PriceTag from '../ui/PriceTag'
import QuantityStepper from '../ui/QuantityStepper'
import IngredientOrbit from './IngredientOrbit'

const trust = [
  { icon: 'truck', text: 'Free delivery on prepaid' },
  { icon: 'lock', text: 'Pay after we confirm' },
  { icon: 'shield', text: 'FSSAI licensed' },
  { icon: 'leaf', text: '100% vegetarian' },
  { icon: 'bag', text: `Cash on delivery (+₹${product.codFee})` },
]

// The first screen: on the left the sachet inside its rotating ingredient orbit,
// on the right the promise, the price and the buy buttons.
export default function HomeHero() {
  const { addToCart, buyNow } = usePurchase()
  const [quantity, setQuantity] = useState(1)

  return (
    <section className="hero hero--orbit hero--intro" aria-labelledby="hero-title">
      <div className="hero__spotlight" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__visual">
          <IngredientOrbit />
        </div>

        <div className="hero__copy">
          <p className="eyebrow">
            {product.name} · {product.flavour}
          </p>
          <h1 id="hero-title">
            <span className="visually-hidden">{product.name}: </span>
            <span className="hero__line">
              <span>Ek sachet.</span>
            </span>{' '}
            <span className="hero__line">
              <em>Poora swaad.</em>
            </span>
          </h1>
          <p className="hero__lead">
            24 g protein in every single-serve sachet — with no added sugar, no artificial sweeteners and no fillers.
          </p>

          <ul className="hero__points">
            {heroPoints.map((point) => (
              <li key={point.label}>
                <CountUp value={point.value} />
                <span>{point.label}</span>
              </li>
            ))}
          </ul>

          <div className="hero__buy">
            <PriceTag size="large" />
            <p className="hero__pack">
              {product.pack} ({product.netWeight})
            </p>
            <p className="hero__region">
              <Icon name="truck" size={16} /> Now delivering across Gujarat
            </p>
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
