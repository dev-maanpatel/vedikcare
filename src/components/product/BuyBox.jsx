import { useRef, useState } from 'react'
import { badges, discountPercent, flavours, product } from '../../data/product'
import { usePurchase } from '../../hooks/usePurchase'
import Link from '../../router/Link'
import { paths } from '../../router/paths'
import { formatPrice } from '../../utils/format'
import Icon from '../ui/Icon'
import PriceTag from '../ui/PriceTag'
import QuantityStepper from '../ui/QuantityStepper'
import PincodeCheck from './PincodeCheck'

const services = [
  { icon: 'truck', title: 'Free delivery', text: 'On every prepaid order, within Gujarat.' },
  { icon: 'lock', title: 'Pay after confirming', text: 'UPI link on WhatsApp, or cash on delivery.' },
  { icon: 'bag', title: 'Cash on delivery', text: `Available for ₹${product.codFee} extra per order.` },
  { icon: 'mail', title: 'Invoice included', text: 'With every confirmed order.' },
]

export default function BuyBox() {
  const { addToCart, buyNow } = usePurchase()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const timer = useRef(0)

  const add = (event) => {
    addToCart(quantity, event)
    setAdded(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <div className="buybox" id="buybox">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to={paths.home}>Home</Link>
        <span aria-hidden="true">/</span>
        <Link to={paths.shop}>Shop</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Protein Powder</span>
      </nav>

      <h1 className="buybox__title">
        {product.name} <span>{product.flavour} Flavour</span>
      </h1>
      <p className="buybox__pack">
        <strong>24 g protein</strong> per sachet · {product.pack} ({product.netWeight})
      </p>

      <PriceTag size="large" />
      <p className="buybox__save">
        You save {formatPrice(product.mrp - product.price)} · ≈ ₹{Math.round(product.price / product.sachets)} per sachet
      </p>

      <fieldset className="flavours">
        <legend>Flavour</legend>
        <div className="flavours__list">
          {flavours.map((flavour) => (
            <button
              type="button"
              key={flavour.id}
              className={`flavour ${flavour.available ? 'is-selected' : ''}`}
              disabled={!flavour.available}
              aria-pressed={flavour.available}
            >
              <img src={flavour.image} alt="" width="120" height="64" loading="lazy" />
              <span className="flavour__name">{flavour.name}</span>
              <span className="flavour__state">{flavour.available ? <Icon name="check" size={14} /> : 'Coming soon'}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="packs">
        <legend>Pack</legend>
        <label className="pack is-selected">
          <input type="radio" name="pack" checked readOnly />
          <span className="pack__off">{discountPercent}% OFF</span>
          <span className="pack__name">Box of 28 sachets</span>
          <span className="pack__price">
            MRP <s>{formatPrice(product.mrp)}</s> <strong>{formatPrice(product.price)}</strong>
          </span>
          <span className="pack__tag">In stock</span>
        </label>
        <p className="packs__note">Sold as a box of 28 — sachets are not sold individually.</p>
      </fieldset>

      <div className="buybox__actions">
        <QuantityStepper value={quantity} onChange={setQuantity} label="Boxes" />
        <button type="button" className={`button button--outline ${added ? 'is-done' : ''}`} onClick={add}>
          <span aria-live="polite">{added ? 'Added ✓' : 'Add to cart'}</span>
        </button>
        <button type="button" className="button button--primary buybox__buy" onClick={() => buyNow(quantity)}>
          Buy now
        </button>
      </div>

      <p className="buybox__assure">
        <Icon name="lock" size={16} />
        <span>
          No payment on this website — we confirm your order on WhatsApp first, then you pay by UPI link or cash on delivery.{' '}
          <a href="#how-to-order">How ordering works</a>
        </span>
      </p>

      <ul className="chips">
        {badges.map((badge) => (
          <li key={badge}>
            <Icon name="check" size={14} />
            {badge}
          </li>
        ))}
      </ul>

      <ul className="services">
        {services.map((item) => (
          <li key={item.title}>
            <Icon name={item.icon} size={20} />
            <span>
              <strong>{item.title}</strong>
              {item.text}
            </span>
          </li>
        ))}
      </ul>

      <PincodeCheck />
    </div>
  )
}
