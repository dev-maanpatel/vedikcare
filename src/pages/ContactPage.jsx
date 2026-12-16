import { useState } from 'react'
import PageHero from '../components/ui/PageHero'
import Icon from '../components/ui/Icon'
import { WhatsAppIcon } from '../components/layout/WhatsAppButton'
import { brand, trackOrderHref, whatsappHref } from '../data/brand'
import Link from '../router/Link'
import { paths } from '../router/paths'

const topics = ['Order request', 'Track my order', 'Product question', 'Feedback', 'Other']

// Messages open in the visitor's email app, addressed to the store.
export default function ContactPage() {
  const [form, setForm] = useState({ name: '', topic: topics[0], message: '' })
  const [error, setError] = useState('')

  const submit = (event) => {
    event.preventDefault()
    if (form.name.trim().length < 2 || form.message.trim().length < 5) {
      setError('Please add your name and a short message.')
      return
    }
    const body = `${form.message.trim()}\n\n— ${form.name.trim()}`
    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(form.topic)}&body=${encodeURIComponent(body)}`
  }

  const update = (name) => (event) => {
    setForm((current) => ({ ...current, [name]: event.target.value }))
    setError('')
  }

  return (
    <>
      <PageHero eyebrow="Contact us" title="We’re here *to help.*" text="Questions about your order, the product or delivery — chat with us on WhatsApp or write to us by email." crumb="Contact" image="/assets/product/sachet-front.webp" imageAlt="VedikCare Protein Powder chocolate sachet" seal="WhatsApp · Email · We reply · " />
      <section className="section section--tight">
        <div className="container contact">
          <div className="contact__cards">
            <article className="contact-card contact-card--whatsapp">
              <WhatsAppIcon size={24} />
              <h2>WhatsApp</h2>
              <p>The quickest way to reach us — about an order, the product or delivery.</p>
              <a href={whatsappHref(`Hi ${brand.name}, I have a question.`)} target="_blank" rel="noopener noreferrer">
                Chat with us →
              </a>
            </article>
            <article className="contact-card">
              <Icon name="mail" />
              <h2>Email</h2>
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
              <a href={`mailto:${brand.altEmail}`}>{brand.altEmail}</a>
            </article>
            <article className="contact-card">
              <Icon name="truck" />
              <h2>Track an order</h2>
              <p>Message us on WhatsApp with your name and mobile number and we will share your order status.</p>
              <a href={trackOrderHref} target="_blank" rel="noopener noreferrer">Ask about my order on WhatsApp →</a>
            </article>
            <article className="contact-card">
              <Icon name="pin" />
              <h2>Marketed by</h2>
              <p>
                {brand.company}
                <br />
                {brand.address}
              </p>
            </article>
            <article className="contact-card">
              <Icon name="shield" />
              <h2>Common questions</h2>
              <p>Delivery, payment, ingredients and more.</p>
              <Link to={paths.faq}>Read the FAQs →</Link>
            </article>
          </div>

          <form className="contact-form" onSubmit={submit} noValidate>
            <h2>Send us a message</h2>
            <div className="field">
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" autoComplete="name" value={form.name} onChange={update('name')} />
            </div>
            <div className="field">
              <label htmlFor="contact-topic">Topic</label>
              <select id="contact-topic" value={form.topic} onChange={update('topic')}>
                {topics.map((topic) => (
                  <option key={topic}>{topic}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" rows={5} value={form.message} onChange={update('message')} />
            </div>
            {error && (
              <p className="field__error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="button button--primary">
              Write email
            </button>
            <p className="drawer__note">This opens your email app with the message addressed to {brand.email}.</p>
          </form>
        </div>
      </section>
    </>
  )
}
