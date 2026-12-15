import { discountPercent, product } from '../../data/product'
import { formatPrice } from '../../utils/format'

// Selling price, struck-through MRP and the discount, as on the pack's listing.
export default function PriceTag({ size = 'medium', showTaxNote = true, className = '' }) {
  return (
    <div className={`price-tag price-tag--${size} ${className}`.trim()}>
      <p className="price-tag__row">
        <span className="visually-hidden">Selling price</span>
        <strong className="price-tag__price">{formatPrice(product.price)}</strong>
        <span className="price-tag__mrp">
          <span className="price-tag__label">MRP</span> <s><span className="visually-hidden">original price </span>{formatPrice(product.mrp)}</s>
        </span>
        <span className="price-tag__off">{discountPercent}% OFF</span>
      </p>
      {showTaxNote && <p className="price-tag__note">Inclusive of all taxes</p>}
    </div>
  )
}
