import { useState } from 'react'
import { brand, whatsappHref } from '../../data/brand'
import { product } from '../../data/product'
import { useCart } from '../../hooks/useCart'
import { deliversTo, isValidPincode, notDeliveredMessage } from '../../utils/delivery'
import { formatPrice } from '../../utils/format'
import CartLine from './CartLine'
import CartTotals from './CartTotals'

const emptyForm = { name: '', phone: '', email: '', pincode: '', address: '', payment: 'online' }

const validators = {
  name: (value) => (value.trim().length >= 2 ? '' : 'Please enter your full name.'),
  phone: (value) => (/^[6-9][0-9]{9}$/.test(value) ? '' : 'Enter a 10-digit mobile number.'),
  email: (value) => (!value.trim() || /^\S+@\S+\.\S+$/.test(value) ? '' : 'Enter a valid email address, or leave it empty.'),
  pincode: (value) => {
    if (!isValidPincode(value)) return 'Enter a 6-digit pincode.'
    return deliversTo(value) ? '' : notDeliveredMessage(value)
  },
  address: (value) => (value.trim().length >= 10 ? '' : 'Please enter your full delivery address.'),
}

const fields = [
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'phone', label: 'Mobile number', autoComplete: 'tel-national', inputMode: 'numeric', maxLength: 10 },
  { name: 'email', label: 'Email (optional)', autoComplete: 'email', type: 'email' },
  { name: 'pincode', label: 'Pincode', autoComplete: 'postal-code', inputMode: 'numeric', maxLength: 6 },
]

// Collects delivery details and sends the order request to the store on WhatsApp, with email as a fallback.
// No payment is taken on this page: the store confirms every order first and then shares payment details.
export default function CheckoutForm() {
  const { quantity, subtotal } = useCart()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState('')

  const cod = form.payment === 'cod'
  const total = subtotal + (cod ? product.codFee : 0)

  const update = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const send = (channel) => {
    const found = Object.fromEntries(Object.entries(validators).map(([name, check]) => [name, check(form[name])]))
    setErrors(found)
    const firstError = Object.keys(found).find((name) => found[name])
    if (firstError) {
      document.getElementById(`checkout-${firstError}`)?.focus()
      return
    }

    const message = [
      'Hello VedikCare, I would like to place an order.',
      '',
      `Order: ${quantity} × ${product.name} (${product.flavour}, ${product.pack})`,
      `Payment: ${cod ? `Cash on delivery (+${formatPrice(product.codFee)})` : 'Online (please send a payment link)'}`,
      `Total: ${formatPrice(total)}`,
      '',
      `Name: ${form.name.trim()}`,
      `Mobile: ${form.phone}`,
      ...(form.email.trim() ? [`Email: ${form.email.trim()}`] : []),
      `Pincode: ${form.pincode}`,
      `Address: ${form.address.trim()}`,
    ].join('\n')

    if (channel === 'whatsapp') {
      window.open(whatsappHref(message), '_blank', 'noopener')
    } else {
      window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent('New order request')}&body=${encodeURIComponent(message)}`
    }
    setSent(channel)
  }

  const submit = (event) => {
    event.preventDefault()
    send('whatsapp')
  }

  return (
    <form className="checkout" onSubmit={submit} noValidate>
      <div className="checkout__form">
        <section className="checkout__card" aria-labelledby="checkout-delivery">
          <h2 id="checkout-delivery">
            <span>1</span> Delivery details
          </h2>
          <div className="checkout__fields">
            {fields.map((field) => (
              <div className="field" key={field.name}>
                <label htmlFor={`checkout-${field.name}`}>{field.label}</label>
                <input
                  id={`checkout-${field.name}`}
                  type={field.type ?? 'text'}
                  inputMode={field.inputMode}
                  autoComplete={field.autoComplete}
                  maxLength={field.maxLength}
                  value={form[field.name]}
                  aria-invalid={Boolean(errors[field.name])}
                  aria-describedby={errors[field.name] ? `checkout-${field.name}-error` : undefined}
                  onChange={(event) => update(field.name, field.inputMode === 'numeric' ? event.target.value.replace(/\D/g, '') : event.target.value)}
                />
                {errors[field.name] && (
                  <p className="field__error" id={`checkout-${field.name}-error`}>
                    {errors[field.name]}
                  </p>
                )}
              </div>
            ))}
            <div className="field field--wide">
              <label htmlFor="checkout-address">Delivery address</label>
              <textarea
                id="checkout-address"
                rows={3}
                autoComplete="street-address"
                value={form.address}
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? 'checkout-address-error' : undefined}
                onChange={(event) => update('address', event.target.value)}
              />
              {errors.address && (
                <p className="field__error" id="checkout-address-error">
                  {errors.address}
                </p>
              )}
            </div>
          </div>
          <p className="checkout__hint">We currently deliver within Gujarat.</p>
        </section>

        <section className="checkout__card" aria-labelledby="checkout-payment">
          <h2 id="checkout-payment">
            <span>2</span> Payment preference
          </h2>
          <fieldset className="payment">
            <legend className="visually-hidden">Payment preference</legend>
            <label>
              <input type="radio" name="payment" value="online" checked={!cod} onChange={() => update('payment', 'online')} />
              <span>
                Pay online <small>UPI payment link sent on WhatsApp after we confirm · free delivery</small>
              </span>
            </label>
            <label>
              <input type="radio" name="payment" value="cod" checked={cod} onChange={() => update('payment', 'cod')} />
              <span>
                Cash on delivery <small>+{formatPrice(product.codFee)} per order</small>
              </span>
            </label>
          </fieldset>
          <p className="checkout__hint">No payment is taken on this page. We confirm your order on WhatsApp first, then share the payment link or arrange cash on delivery.</p>
        </section>
      </div>

      <aside className="checkout__summary" aria-labelledby="checkout-summary">
        <h2 id="checkout-summary">Order summary</h2>
        <CartLine />
        <CartTotals cod={cod} />
        <button type="submit" className="button button--whatsapp button--block">
          Send order on WhatsApp
        </button>
        <button type="button" className="checkout__alt" onClick={() => send('email')}>
          No WhatsApp? Send by email instead
        </button>
        {sent ? (
          <p className="checkout__sent" role="status">
            {sent === 'whatsapp'
              ? 'WhatsApp should now be open with your order filled in. Press send there — your order is placed once we reply to confirm it.'
              : `Your email app should now be open with the order request to ${brand.email}. Press send there — your order is placed once we reply to confirm it.`}
          </p>
        ) : (
          <p className="drawer__note">Your order opens in WhatsApp as a ready-to-send message. We reply on WhatsApp to confirm every order.</p>
        )}
      </aside>
    </form>
  )
}
