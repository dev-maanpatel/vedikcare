import { useRef } from 'react'
import { product } from '../../data/product'
import { useCart } from '../../hooks/useCart'
import { useEscape } from '../../hooks/useEscape'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { paths } from '../../router/paths'
import Link from '../../router/Link'
import Icon from '../ui/Icon'
import PriceTag from '../ui/PriceTag'
import CartLine from './CartLine'
import CartTotals from './CartTotals'

// A quick look at the cart from any page.
export default function CartDrawer() {
  const { quantity, open, closeCart } = useCart()
  const panel = useRef(null)

  useLockBodyScroll(open)
  useEscape(open, closeCart)
  useFocusTrap(open, panel)

  const tab = open ? 0 : -1

  return (
    <div className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open} inert={!open}>
      <button type="button" className="drawer__backdrop" tabIndex={-1} aria-label="Close cart" onClick={closeCart} />
      <aside className="drawer__panel" role="dialog" aria-modal="true" aria-labelledby="drawer-title" ref={panel}>
        <header className="drawer__head">
          <h2 id="drawer-title">
            Your cart {quantity > 0 && <span className="drawer__count">{quantity} {quantity === 1 ? 'box' : 'boxes'}</span>}
          </h2>
          <button type="button" className="icon-button" onClick={closeCart} aria-label="Close cart" tabIndex={tab}>
            <Icon name="close" />
          </button>
        </header>

        {quantity === 0 ? (
          <div className="drawer__empty">
            <span className="drawer__empty-icon" aria-hidden="true">
              <Icon name="bag" size={30} />
            </span>
            <p className="drawer__empty-title">Your cart is empty</p>
            <p className="drawer__empty-text">One box holds 28 single-serve sachets — 24 g protein each.</p>
            <Link className="drawer__suggest" to={paths.product} onClick={closeCart} tabIndex={tab}>
              <img src="/assets/product/sachet-front.webp" alt="" width="44" height="64" />
              <span>
                <strong>{product.name}</strong>
                <PriceTag size="small" showTaxNote={false} />
              </span>
              <Icon name="arrow" size={18} />
            </Link>
            <Link className="button button--primary" to={paths.shop} onClick={closeCart} tabIndex={tab}>
              Continue shopping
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
