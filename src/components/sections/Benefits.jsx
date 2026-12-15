import { benefitNote, benefits, moments } from '../../data/content'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export function CardGrid({ items, className = '' }) {
  return (
    <ul className={`cards ${className}`.trim()}>
      {items.map((item, index) => (
        <Reveal as="li" key={item.title} delay={index * 80} className="card">
          <span className="icon-circle">
            <Icon name={item.icon} />
          </span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </Reveal>
      ))}
    </ul>
  )
}

export default function Benefits() {
  return (
    <section className="section section--olive" id="benefits" aria-labelledby="benefits-title">
      <div className="container">
        <SectionHeading
          eyebrow="Why VedikCare"
          title="Protein for your everyday wellness."
          text="High-quality proteins, natural herbs and a probiotic blend to support your daily nutrition and active lifestyle."
          id="benefits-title"
        />
        <CardGrid items={benefits} className="cards--four" />
        <p className="footnote">{benefitNote}</p>
        <p className="who">
          <span>Who can use it</span> Made for men &amp; women.
        </p>
      </div>
    </section>
  )
}

export function Moments() {
  return (
    <section className="section section--tint" aria-labelledby="moments-title">
      <div className="container">
        <SectionHeading eyebrow="When to use" title="Any moment that needs protein." id="moments-title" />
        <CardGrid items={moments} className="cards--three" />
      </div>
    </section>
  )
}
