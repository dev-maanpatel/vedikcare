import CheckoutForm from '../components/cart/CheckoutForm'
import PageHero from '../components/ui/PageHero'
import { useCart } from '../hooks/useCart'
import Link from '../router/Link'
import { paths } from '../router/paths'

export default function CheckoutPage() {
  const { quantity } = useCart()

  return (
    <>
      <PageHero eyebrow="Checkout" title="Checkout" text="Delivery details and payment preference. We confirm every order on WhatsApp." crumb="Checkout" compact />
      <section className="section section--tight">
        <div className="container">
          {quantity === 0 ? (
            <div className="empty-state">
              <p>Your cart is empty, so there is nothing to check out yet.</p>
              <Link className="button button--primary" to={paths.product}>
                Shop the box
              </Link>
            </div>
          ) : (
            <CheckoutForm />
          )}
        </div>
      </section>
    </>
  )
}
