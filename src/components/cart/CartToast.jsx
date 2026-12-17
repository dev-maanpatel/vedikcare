import { useEffect } from 'react'
import { product } from '../../data/product'
import { useCart } from '../../hooks/useCart'
import { paths } from '../../router/paths'
import Link from '../../router/Link'
import Icon from '../ui/Icon'

// A short confirmation after something is added to the cart.
export default function CartToast() {
  const { lastAdded, dismissAdded, quantity, open } = useCart()

  useEffect(() => {
    if (!lastAdded) return undefined
    const timer = window.setTimeout(dismissAdded, 3200)
    return () => window.clearTimeout(timer)
  }, [lastAdded, dismissAdded])

  // The open cart drawer already shows what was added; the toast would only cover it.
  if (!lastAdded || open) return null
  const full = lastAdded.amount === 0

  return (
    <div className="toast" role="status" key={lastAdded.at}>
      <span className="toast__icon">
        <Icon name={full ? 'cart' : 'check'} size={18} />
      </span>
      <p>
        {full ? `You can order up to ${product.maxQuantity} boxes at a time.` : `Added to cart · ${quantity} ${quantity === 1 ? 'box' : 'boxes'} in your cart`}
      </p>
      <Link to={paths.cart} className="toast__link" onClick={dismissAdded}>
        View cart
      </Link>
      <button type="button" className="toast__close" aria-label="Dismiss" onClick={dismissAdded}>
        <Icon name="close" size={16} />
      </button>
    </div>
  )
}
