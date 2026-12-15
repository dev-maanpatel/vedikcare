import { product } from '../../data/product'
import { useCart } from '../../hooks/useCart'
import { paths } from '../../router/paths'
import Link from '../../router/Link'
import { formatPrice } from '../../utils/format'
import QuantityStepper from '../ui/QuantityStepper'

// The one product line in the cart, with quantity controls and removal.
export default function CartLine({ onNavigate, editable = true }) {
  const { quantity, setQuantity, clear } = useCart()

  return (
    <article className="line">
      <Link to={paths.product} className="line__image" onClick={onNavigate} tabIndex={-1} aria-hidden="true">
        <img src="/assets/product/sachet-front.webp" alt="" width="84" height="123" />
      </Link>
      <div className="line__info">
        <h3>
          <Link to={paths.product} onClick={onNavigate}>
            {product.name}
          </Link>
        </h3>
        <p>
          {product.flavour} · {product.pack}
        </p>
        <p className="line__price">
          {formatPrice(product.price)} <s>{formatPrice(product.mrp)}</s>
          <span className="line__each">per box</span>
        </p>
        {editable ? (
          <div className="line__controls">
            <QuantityStepper value={quantity} onChange={setQuantity} min={1} label="Boxes" />
            <button type="button" className="link-button" onClick={clear}>
              Remove
            </button>
          </div>
        ) : (
          <p className="line__qty">Quantity: {quantity}</p>
        )}
      </div>
      <p className="line__total">{formatPrice(quantity * product.price)}</p>
    </article>
  )
}
