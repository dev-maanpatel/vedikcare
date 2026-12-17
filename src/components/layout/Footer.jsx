import { useState } from 'react'
import { brand, footerGroups, whatsappHref } from '../../data/brand'
import { product } from '../../data/product'
import Link from '../../router/Link'
import { paths } from '../../router/paths'
import { formatPrice } from '../../utils/format'
import Icon from '../ui/Icon'
import { WhatsAppIcon } from './WhatsAppButton'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const phonePattern = /^(\+?91[\s-]?)?[6-9]\d{9}$/

// No mailing list backend yet: the sign-up sends a ready-written WhatsApp message to the store instead.
function UpdatesTicket() {
  const [value, setValue] = useState('')
  const [state, setState] = useState({ error: '', sent: false })

  const submit = (event) => {
    event.preventDefault()
    const contact = value.trim()
    if (!emailPattern.test(contact) && !phonePattern.test(contact.replace(/\s/g, ''))) {
      setState({ error: 'Enter a valid email or 10-digit WhatsApp number.', sent: false })
      return
    }
    const body = `Please add me to VedikCare recipes, tips and launch updates.\n\nContact: ${contact}`
    window.open(whatsappHref(body), '_blank', 'noopener')
    setState({ error: '', sent: true })
  }

  return (
    <div className="ticket">
      <form className="ticket__main" onSubmit={submit} noValidate>
        <p className="ticket__eyebrow">Tear off a little extra</p>
        <h3>Recipes, tips &amp; launch updates.</h3>
        <div className="ticket__row">
          <label className="visually-hidden" htmlFor="ticket-contact">
            Email or WhatsApp number
          </label>
          <input
            id="ticket-contact"
            type="text"
            inputMode="email"
            autoComplete="email"
            placeholder="Email or WhatsApp number"
            value={value}
            aria-invalid={Boolean(state.error)}
            aria-describedby="ticket-note"
            onChange={(event) => {
              setValue(event.target.value)
              setState({ error: '', sent: false })
            }}
          />
          <button type="submit" className="button button--primary">
            Count me in
          </button>
        </div>
        <p className={`ticket__note ${state.error ? 'is-error' : ''}`} id="ticket-note" role={state.error ? 'alert' : undefined}>
          {state.error || (state.sent ? 'WhatsApp has opened — press send to finish signing up.' : 'This opens WhatsApp with your sign-up message ready to send.')}
        </p>
      </form>
      <div className="ticket__stub" aria-hidden="true">
        <img src={brand.logoMark} alt="" width="326" height="220" loading="lazy" />
        <strong>24g</strong>
        <span>Protein / sachet</span>
      </div>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__tear" aria-hidden="true">
        <span>
          <Icon name="scissors" size={16} /> Tear here
        </span>
      </div>

      <div className="container footer__cta">
        <div className="footer__pitch">
          <img className="footer__pack" src="/assets/product/sachet-front.webp" alt="" width="620" height="908" loading="lazy" />
          <div>
            <p className="footer__eyebrow">Before you go</p>
            <h2>
              Ek sachet. <em>Poora swaad.</em>
            </h2>
            <svg className="footer__swoosh" viewBox="0 0 240 12" aria-hidden="true">
              <path d="M2 9c60-8 150-9 236-2" />
            </svg>
            <p className="footer__offer">
              Box of 28 sachets · {formatPrice(product.price)} · free delivery on prepaid orders
            </p>
            <Link className="button button--gold" to={paths.product}>
              Shop the box →
            </Link>
          </div>
        </div>
        <UpdatesTicket />
      </div>

      <div className="container footer__grid">
        <div className="footer__brand">
          <div className="footer__logo">
            <img className="footer__mark" src={brand.logoMark} alt="" width="326" height="220" loading="lazy" />
            <img className="footer__wordmark" src={brand.logo} alt={brand.name} width="559" height="110" loading="lazy" />
          </div>
          <p>{brand.tagline}.</p>
        </div>

        {footerGroups.map((group) => (
          <nav className="footer__group" key={group.title} aria-label={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="footer__group">
          <h3>Contact</h3>
          <ul className="footer__contact">
            <li>
              <WhatsAppIcon size={18} />
              <a href={whatsappHref(`Hi ${brand.name}, I have a question.`)} target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </li>
            <li>
              <Icon name="mail" size={18} />
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
            </li>
            <li>
              <Icon name="mail" size={18} />
              <a href={`mailto:${brand.altEmail}`}>{brand.altEmail}</a>
            </li>
            <li>
              <Icon name="pin" size={18} />
              <span>{brand.city}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__badges">
        <span>
          <Icon name="lock" size={14} /> Pay after we confirm your order
        </span>
        <span>UPI link or cash on delivery</span>
        <span>
          <i className="veg-dot" aria-hidden="true" /> 100% vegetarian
        </span>
        <span>FSSAI licensed</span>
        <span>Made in Bharat</span>
      </div>

      <div className="container footer__legal">
        <div>
          <p>
            <strong>Marketed by</strong> {brand.company}, {brand.address} · FSSAI Lic. No. {brand.license}
          </p>
          <p>
            <strong>Manufactured by</strong> {brand.maker}, {brand.makerAddress} · FSSAI Lic. No. {brand.makerLicense}
          </p>
        </div>
        <p>
          <strong>Allergen information:</strong> Contains milk. May contain traces of soy &amp; nuts. <strong>Caution:</strong> Do not exceed the recommended daily usage. Pregnant or lactating women, individuals with food allergies or medical conditions should consult a healthcare professional before use. Keep out of reach of children.
        </p>
      </div>

      <div className="container footer__end">
        <p>© 2026 {brand.company} All rights reserved.</p>
        <button type="button" className="footer__top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top ↑
        </button>
      </div>
    </footer>
  )
}
