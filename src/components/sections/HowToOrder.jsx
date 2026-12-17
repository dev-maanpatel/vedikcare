import { brand, whatsappHref } from '../../data/brand'
import { orderSteps } from '../../data/content'
import { pendingInfo, product } from '../../data/product'
import Link from '../../router/Link'
import { paths } from '../../router/paths'
import { WhatsAppIcon } from '../layout/WhatsAppButton'
import Icon from '../ui/Icon'
import MissingInfo from '../ui/MissingInfo'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

// How buying actually works on this site (order request → confirmation → payment), and the
// terms behind it. Each line matches the checkout page; nothing here promises more than it does.
export default function HowToOrder({ id = 'how-to-order', tone = 'tint' }) {
  const terms = [
    {
      icon: 'lock',
      title: 'Payment',
      lines: ['No payment is taken on this website.', 'After we confirm your order: a UPI payment link on WhatsApp, or cash on delivery.'],
    },
    {
      icon: 'truck',
      title: 'Delivery',
      lines: [
        'We currently deliver within Gujarat.',
        'Free on every prepaid order.',
        `Cash on delivery: ₹${product.codFee} extra per order, not per box.`,
        ...(pendingInfo.deliveryTime ? [pendingInfo.deliveryTime] : []),
      ],
      missing: pendingInfo.deliveryTime ? null : 'Estimated delivery time',
    },
    {
      icon: 'mail',
      title: 'Invoice & updates',
      lines: ['An invoice with every confirmed order.', 'Order updates on WhatsApp, from confirmation to delivery.'],
    },
    {
      icon: 'shield',
      title: 'Returns & support',
      lines: pendingInfo.returns ? [pendingInfo.returns] : ['A problem with your order? Message us on WhatsApp or email us with a photo, and we will help.'],
      missing: pendingInfo.returns ? null : 'Return / refund policy',
    },
  ]

  return (
    <section className={`section section--${tone} order-how`} id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHeading
          eyebrow="How ordering works"
          title="Simple, and *confirmed by a person.*"
          text="You send an order request; we confirm it with you before any payment. Here is every step."
          id={`${id}-title`}
        />

        <ol className="order-steps">
          {orderSteps.map((step, index) => (
            <Reveal as="li" key={step.title} className="order-step" delay={index * 90}>
              <span className="order-step__num" aria-hidden="true">
                {index + 1}
              </span>
              <span className="order-step__icon" aria-hidden="true">
                <Icon name={step.icon} size={22} />
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>

        <div className="order-terms">
          {terms.map((term, index) => (
            <Reveal key={term.title} className="order-term" delay={index * 70}>
              <h3>
                <Icon name={term.icon} size={20} /> {term.title}
              </h3>
              <ul>
                {term.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              {term.missing && <MissingInfo what={term.missing} />}
            </Reveal>
          ))}
        </div>

        <Reveal className="order-help">
          <p>
            <strong>Questions before you order?</strong> We answer on WhatsApp, or by email at <a href={`mailto:${brand.email}`}>{brand.email}</a>.
          </p>
          <div className="order-help__actions">
            <a className="button button--whatsapp" href={whatsappHref(`Hi ${brand.name}, I have a question before ordering.`)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={20} /> Ask on WhatsApp
            </a>
            <Link className="button button--outline" to={paths.faq}>
              Read the FAQs
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
