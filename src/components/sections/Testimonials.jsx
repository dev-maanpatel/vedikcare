import { useState } from 'react'
import { whatsappHref } from '../../data/brand'
import { product } from '../../data/product'
import { testimonials } from '../../data/testimonials'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import { accent } from '../ui/SectionHeading'

const prompts = [
  { icon: 'cup', title: 'The taste', text: 'How the chocolate shake tastes with water or milk.' },
  { icon: 'clock', title: 'Your routine', text: 'When you have it — after a workout, in the morning, as a snack.' },
  { icon: 'bag', title: 'The sachets', text: 'How the single-serve sachets fit into your day.' },
]

function Stars({ value, size = 18 }) {
  return (
    <span className="stars" role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} className={index < value ? 'is-on' : ''}>
          <Icon name="star" size={size} />
        </span>
      ))}
    </span>
  )
}

function ReviewForm() {
  const [form, setForm] = useState({ name: '', city: '', rating: 0, message: '' })
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const update = (name) => (event) => {
    setForm((current) => ({ ...current, [name]: event.target.value }))
    setError('')
    setSent(false)
  }

  const submit = (event) => {
    event.preventDefault()
    if (form.name.trim().length < 2 || !form.rating || form.message.trim().length < 10) {
      setError('Please add your name, a star rating and a few words about your experience.')
      return
    }
    const body = [
      `Rating: ${form.rating} / 5`,
      `Name: ${form.name.trim()}`,
      form.city.trim() && `City: ${form.city.trim()}`,
      '',
      form.message.trim(),
      '',
      'I agree that VedikCare may publish this review with my first name and city.',
    ]
      .filter((line) => line !== false && line !== '')
      .join('\n')
    window.open(whatsappHref(`My review: ${product.name} (${product.flavour})\n${body}`), '_blank', 'noopener')
    setSent(true)
  }

  return (
    <form className="review-form" onSubmit={submit} noValidate>
      <h3>Share your experience</h3>
      <fieldset className="review-form__rating">
        <legend>Your rating</legend>
        <div>
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              className={value <= form.rating ? 'is-on' : ''}
              aria-pressed={value === form.rating}
              aria-label={`${value} star${value > 1 ? 's' : ''}`}
              onClick={() => {
                setForm((current) => ({ ...current, rating: value }))
                setError('')
              }}
            >
              <Icon name="star" size={26} />
            </button>
          ))}
        </div>
      </fieldset>
      <div className="review-form__row">
        <div className="field">
          <label htmlFor="review-name">Your name</label>
          <input id="review-name" autoComplete="given-name" value={form.name} onChange={update('name')} />
        </div>
        <div className="field">
          <label htmlFor="review-city">City (optional)</label>
          <input id="review-city" autoComplete="address-level2" value={form.city} onChange={update('city')} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="review-message">Your review</label>
        <textarea id="review-message" rows="4" value={form.message} onChange={update('message')} />
      </div>
      {error && (
        <p className="field__error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="button button--primary">
        Send my review
      </button>
      <p className="review-form__note">
        {sent ? 'WhatsApp has opened — press send and we will read it.' : 'This opens WhatsApp with your review ready to send. We publish reviews only from verified buyers, with their permission.'}
      </p>
    </form>
  )
}

// Testimonials: shows real reviews from data/testimonials.js, and always lets customers add theirs.
export default function Testimonials({ id = 'reviews' }) {
  const hasReviews = testimonials.length > 0

  return (
    <section className="section testimonials" id={id} aria-labelledby={`${id}-title`}>
      <div className="container testimonials__grid">
        <Reveal className="testimonials__intro">
          <p className="eyebrow">Testimonials</p>
          <h2 id={`${id}-title`}>{accent(hasReviews ? 'What customers *say.*' : 'Tried VedikCare? *Tell us.*')}</h2>
          {hasReviews ? (
            <ul className="testimonials__list">
              {testimonials.map((item) => (
                <li className="quote-card" key={`${item.name}-${item.text.slice(0, 20)}`}>
                  <Stars value={item.rating} />
                  <blockquote>“{item.text}”</blockquote>
                  <p className="quote-card__who">
                    <strong>{item.name}</strong>
                    {item.city && ` · ${item.city}`}
                    <span>Verified buyer</span>
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <>
              <p className="testimonials__lead">
                We only show reviews from people who have bought and tried VedikCare — none are published yet. Yours could be the first. A few things worth mentioning:
              </p>
              <ul className="testimonials__prompts">
                {prompts.map((item) => (
                  <li key={item.title}>
                    <span className="icon-circle">
                      <Icon name={item.icon} />
                    </span>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </Reveal>
        <Reveal delay={120}>
          <ReviewForm />
        </Reveal>
      </div>
    </section>
  )
}
