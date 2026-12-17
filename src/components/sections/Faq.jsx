import { useId, useState } from 'react'
import { brand, whatsappHref } from '../../data/brand'
import { faqCategories, faqs } from '../../data/content'
import Link from '../../router/Link'
import { paths } from '../../router/paths'
import Accordion from '../ui/Accordion'
import Icon from '../ui/Icon'
import SectionHeading from '../ui/SectionHeading'

const allItems = faqs.map((faq, index) => ({ id: `faq-${index}`, category: faq.category, title: faq.question, body: faq.answer }))

const matches = (item, words) => {
  const text = `${item.title} ${item.body}`.toLowerCase()
  return words.every((word) => text.includes(word))
}

function HelpCard() {
  return (
    <div className="faq-help">
      <img src="/assets/product/sachet-front.webp" alt="" width="620" height="908" loading="lazy" />
      <div>
        <h3>Still have a question?</h3>
        <p>Chat with us on WhatsApp, or write to us by email.</p>
        <a className="faq-help__whatsapp" href={whatsappHref(`Hi ${brand.name}, I have a question.`)} target="_blank" rel="noopener noreferrer">
          Chat on WhatsApp →
        </a>
        <a href={`mailto:${brand.email}`}>{brand.email}</a>
      </div>
    </div>
  )
}

// The full FAQs page: search, category filters, and the questions grouped by topic.
function FaqBrowser() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const searchId = useId()
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)

  const visible = allItems.filter((item) => (category === 'all' || item.category === category) && matches(item, words))
  const groups = faqCategories.map((group) => ({ ...group, items: visible.filter((item) => item.category === group.id) })).filter((group) => group.items.length)
  const counts = Object.fromEntries(faqCategories.map((group) => [group.id, allItems.filter((item) => item.category === group.id).length]))

  return (
    <div className="faq-browser">
      <div className="faq-browser__tools">
        <div className="faq-search">
          <Icon name="search" size={18} />
          <label className="visually-hidden" htmlFor={searchId}>
            Search the questions
          </label>
          <input id={searchId} type="search" placeholder="Search questions — e.g. delivery, sugar, invoice" value={query} onChange={(event) => setQuery(event.target.value)} autoComplete="off" />
        </div>
        <div className="faq-chips" role="group" aria-label="Filter by topic">
          <button type="button" className={category === 'all' ? 'is-active' : ''} aria-pressed={category === 'all'} onClick={() => setCategory('all')}>
            All <span>{allItems.length}</span>
          </button>
          {faqCategories.map((group) => (
            <button key={group.id} type="button" className={category === group.id ? 'is-active' : ''} aria-pressed={category === group.id} onClick={() => setCategory(group.id)}>
              {group.label} <span>{counts[group.id]}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="visually-hidden" role="status">
        {visible.length} {visible.length === 1 ? 'question' : 'questions'} shown
      </p>

      {groups.length === 0 ? (
        <div className="faq-empty">
          <p>
            No questions match “{query.trim()}”{category !== 'all' && ' in this topic'}.
          </p>
          <div className="faq-empty__actions">
            <button
              type="button"
              className="button button--outline"
              onClick={() => {
                setQuery('')
                setCategory('all')
              }}
            >
              Show all questions
            </button>
            <a className="button button--whatsapp" href={whatsappHref(`Hi ${brand.name}, I have a question: ${query.trim()}`)} target="_blank" rel="noopener noreferrer">
              Ask us on WhatsApp
            </a>
          </div>
        </div>
      ) : (
        groups.map((group, index) => (
          <section className="faq-group" key={`${group.id}-${category}-${query}`} aria-labelledby={`faq-group-${group.id}`}>
            <h2 className="faq-group__title" id={`faq-group-${group.id}`}>
              {group.label}
            </h2>
            <Accordion items={group.items} variant="boxed" initial={index === 0 && words.length === 0 ? group.items[0].id : null} />
          </section>
        ))
      )}
    </div>
  )
}

// Questions on the right, heading and a help card on the left (stacked on phones).
// `full` (the FAQs page) adds search and topic filters; elsewhere a short list is shown.
export default function Faq({ limit, id = 'faq', headingLevel = 'h2', full = false }) {
  const items = limit ? allItems.slice(0, limit) : allItems
  const titleId = `${id}-title`

  return (
    <section className="section section--tint" id={id} aria-labelledby={titleId}>
      <div className="container faq-layout">
        <div className="faq-layout__side">
          {headingLevel === 'h2' ? (
            <SectionHeading align="left" eyebrow="FAQs" title="Questions, *answered.*" id={titleId} />
          ) : (
            <h2 className="visually-hidden" id={titleId}>
              Frequently asked questions
            </h2>
          )}
          <HelpCard />
          {limit && (
            <Link className="button button--outline faq-layout__all" to={paths.faq}>
              See all {allItems.length} questions →
            </Link>
          )}
        </div>
        {full ? <FaqBrowser /> : <Accordion items={items} variant="boxed" initial={items[0].id} />}
      </div>
    </section>
  )
}
