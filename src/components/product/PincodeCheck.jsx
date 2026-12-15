import { useState } from 'react'
import { deliversTo, isValidPincode, notDeliveredMessage } from '../../utils/delivery'
import Icon from '../ui/Icon'

export default function PincodeCheck() {
  const [value, setValue] = useState('')
  const [message, setMessage] = useState({ tone: 'hint', text: 'Free delivery on prepaid orders. We currently deliver within Gujarat — enter your pincode to check.' })

  const submit = (event) => {
    event.preventDefault()
    if (!isValidPincode(value)) {
      setMessage({ tone: 'error', text: 'Please enter a valid 6-digit pincode.' })
      return
    }
    if (!deliversTo(value)) {
      setMessage({ tone: 'error', text: notDeliveredMessage(value) })
      return
    }
    setMessage({ tone: 'ok', text: `Good news — we deliver to ${value}. Delivery is free on prepaid orders; final confirmation comes with your order.` })
  }

  return (
    <form className="pincode" onSubmit={submit} noValidate>
      <label htmlFor="pincode">Check delivery</label>
      <div className="pincode__row">
        <span className="pincode__field">
          <Icon name="pin" size={18} />
          <input
            id="pincode"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={6}
            placeholder="Pincode"
            value={value}
            onChange={(event) => setValue(event.target.value.replace(/\D/g, ''))}
            aria-describedby="pincode-message"
          />
        </span>
        <button type="submit" className="button button--ghost">
          Check
        </button>
      </div>
      <p id="pincode-message" className={`pincode__message pincode__message--${message.tone}`} role="status">
        {message.text}
      </p>
    </form>
  )
}
