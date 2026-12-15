import { useState } from 'react'
import { brand } from '../../data/brand'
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
  email: (value) => (/^\S+@\S+\.\S+$/.test(value) ? '' : 'Enter a valid email address.'),
  pincode: (value) => {
    if (!isValidPincode(value)) return 'Enter a 6-digit pincode.'
    return deliversTo(value) ? '' : notDeliveredMessage(value)
  },
  address: (value) => (value.trim().length >= 10 ? '' : 'Please enter your full delivery address.'),
}

const fields = [
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'phone', label: 'Mobile number', autoComplete: 'tel-national', inputMode: 'numeric', maxLength: 10 },
  { name: 'email', label: 'Email', autoComplete: 'email', type: 'email' },
  { name: 'pincode', label: 'Pincode', autoComplete: 'postal-code', inputMode: 'numeric', maxLength: 6 },
]

// Collects delivery details and sends the order request to the store by email.
// No payment is taken on this page: the store confirms every order by email.
export default function CheckoutForm() {
  const { quantity, subtotal } = useCart()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const cod = form.payment === 'cod'
  const total = subtotal + (cod ? product.codFee : 0)

  const update = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const submit = (event) => {
    event.preventDefault()
    const found = Object.fromEntries(Object.entries(validators).map(([name, check]) => [name, check(form[name])]))
    setErrors(found)
    const firstError = Object.keys(found).find((name) => found[name])
    if (firstError) {
      document.getElementById(`checkout-${firstError}`)?.focus()
      return
    }

    const lines = [
      `Order request: ${quantity} × ${product.name} (${product.flavour}, ${product.pack})`,
      `Payment preference: ${cod ? `Cash on delivery (+${formatPrice(product.codFee)})` : 'Online (UPI / cards / netbanking)'}`,
      `Total: ${formatPrice(total)}`,
      '',
      `Name: ${form.name.trim()}`,
      `Mobile: ${form.phone}`,
      `Email: ${form.email}`,
      `Pincode: ${form.pincode}`,
      `Address: ${form.address.trim()}`,
    ]
    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent('New order request')}&body=${encodeURIComponent(lines.join('\n'))}`
    setSent(true)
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
                Pay online <small>UPI, cards, netbanking · free delivery</small>
              </span>
            </label>
            <label>
              <input type="radio" name="payment" value="cod" checked={cod} onChange={() => update('payment', 'cod')} />
              <span>
                Cash on delivery <small>+{formatPrice(product.codFee)} per order</small>
              </span>
            </label>
          </fieldset>
          <p className="checkout__hint">No payment is taken on this page. We reply to your order request by email to confirm it.</p>
        </section>
      </div>

      <aside className="checkout__summary" aria-labelledby="checkout-summary">
        <h2 id="checkout-summary">Order summary</h2>
        <CartLine />
        <CartTotals cod={cod} />
        <button type="submit" className="button button--primary button--block">
          Send order request
        </button>
        {sent ? (
          <p className="checkout__sent" role="status">
            Your email app should now be open with the order request to {brand.email}. Press send there — your order is not placed until we reply to confirm it.
          </p>
        ) : (
          <p className="drawer__note">Your request opens in your email app, addressed to {brand.email}. We confirm every order by email.</p>
        )}
      </aside>
    </form>
  )
}
