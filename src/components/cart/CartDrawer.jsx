import { brand } from '../../data/brand'
import { product } from '../../data/product'
import { useCart } from '../../hooks/useCart'
import { useEscape } from '../../hooks/useEscape'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { paths } from '../../router/paths'
import Link from '../../router/Link'
import Icon from '../ui/Icon'
import CartLine from './CartLine'
import CartTotals from './CartTotals'

// A quick look at the cart from any page.
export default function CartDrawer() {
  const { quantity, open, closeCart } = useCart()

  useLockBodyScroll(open)
  useEscape(open, closeCart)

  const tab = open ? 0 : -1

  return (
    <div className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open} inert={!open}>
      <button type="button" className="drawer__backdrop" tabIndex={-1} aria-label="Close cart" onClick={closeCart} />
      <aside className="drawer__panel" role="dialog" aria-modal="true" aria-label="Your cart">
        <header className="drawer__head">
          <h2>Your cart</h2>
          <button type="button" className="icon-button" onClick={closeCart} aria-label="Close cart" tabIndex={tab}>
            <Icon name="close" />
          </button>
        </header>

        {quantity === 0 ? (
          <div className="drawer__empty">
            <img src={brand.logoMark} alt="" width="96" height="65" />
            <p>Your cart is empty.</p>
            <Link className="button button--primary" to={paths.product} onClick={closeCart} tabIndex={tab}>
              Shop the box
            </Link>
          </div>
        ) : (
          <>
            <div className="drawer__body">
              <CartLine onNavigate={closeCart} />
            </div>
            <footer className="drawer__foot">
              <CartTotals />
              <p className="drawer__note">Free delivery on prepaid orders. Cash on delivery adds ₹{product.codFee} per order.</p>
              <div className="drawer__actions">
                <Link className="button button--outline" to={paths.cart} onClick={closeCart} tabIndex={tab}>
                  View cart
                </Link>
                <Link className="button button--primary" to={paths.checkout} onClick={closeCart} tabIndex={tab}>
                  Checkout
                </Link>
              </div>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
