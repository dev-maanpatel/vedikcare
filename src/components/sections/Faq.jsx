import { brand, whatsappHref } from '../../data/brand'
import { faqs } from '../../data/content'
import Link from '../../router/Link'
import { paths } from '../../router/paths'
import Accordion from '../ui/Accordion'
import SectionHeading from '../ui/SectionHeading'

const allItems = faqs.map((faq, index) => ({ id: `faq-${index}`, title: faq.question, body: faq.answer }))

// Questions on the right, heading and a help card on the left (stacked on phones).
export default function Faq({ limit, id = 'faq', headingLevel = 'h2' }) {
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
          {limit && (
            <Link className="button button--outline faq-layout__all" to={paths.faq}>
              See all {allItems.length} questions →
            </Link>
          )}
        </div>
        <Accordion items={items} variant="boxed" initial={items[0].id} />
      </div>
    </section>
  )
}
