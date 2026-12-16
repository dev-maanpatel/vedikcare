import CartLine from '../components/cart/CartLine'
import CartTotals from '../components/cart/CartTotals'
import PageHero from '../components/ui/PageHero'
import { product } from '../data/product'
import { useCart } from '../hooks/useCart'
import Link from '../router/Link'
import { paths } from '../router/paths'

export default function CartPage() {
  const { quantity } = useCart()

  return (
    <>
      <PageHero eyebrow="Your cart" title={quantity ? `${quantity} ${quantity === 1 ? 'box' : 'boxes'} in your cart` : 'Your cart is empty'} crumb="Cart" compact />
      <section className="section section--tight">
        <div className="container">
          {quantity === 0 ? (
            <div className="empty-state">
              <img src="/assets/product/sachet-front.webp" alt="" width="160" height="234" />
              <p>Nothing here yet. A box of 28 sachets is one tap away.</p>
              <Link className="button button--primary" to={paths.product}>
                Shop the box
              </Link>
            </div>
          ) : (
            <div className="cart-page">
              <div className="cart-page__lines">
                <CartLine />
                <Link to={paths.shop} className="link-button">
                  ← Continue shopping
                </Link>
              </div>
              <aside className="cart-page__summary" aria-label="Order summary">
                <h2>Order summary</h2>
                <CartTotals />
                <p className="drawer__note">Free delivery on prepaid orders. Cash on delivery adds ₹{product.codFee} per order.</p>
                <Link className="button button--primary button--block" to={paths.checkout}>
                  Proceed to checkout
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
