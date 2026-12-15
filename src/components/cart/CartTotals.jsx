import { product } from '../../data/product'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/format'

// MRP, savings and the amount to pay. Cash on delivery adds a flat fee per order.
export default function CartTotals({ cod = false }) {
  const { quantity, subtotal, savings } = useCart()
  const codFee = cod ? product.codFee : 0

  return (
    <dl className="totals">
      <div>
        <dt>MRP ({quantity} {quantity === 1 ? 'box' : 'boxes'})</dt>
        <dd>{formatPrice(quantity * product.mrp)}</dd>
      </div>
      <div className="totals__save">
        <dt>Discount</dt>
        <dd>− {formatPrice(savings)}</dd>
      </div>
      <div>
        <dt>Delivery</dt>
        <dd>{cod ? 'Free' : 'Free on prepaid'}</dd>
      </div>
      {cod && (
        <div>
          <dt>Cash on delivery fee</dt>
          <dd>{formatPrice(codFee)}</dd>
        </div>
      )}
      <div className="totals__total">
        <dt>{cod ? 'Total' : 'Subtotal'}</dt>
        <dd>{formatPrice(subtotal + codFee)}</dd>
      </div>
    </dl>
  )
}
