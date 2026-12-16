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
          title="Protein for your *everyday wellness.*"
          text="High-quality proteins, natural herbs and a probiotic blend to support your daily nutrition and active lifestyle."
          id="benefits-title"
        />
        <div className="bento">
          <Reveal className="bento__photo">
            <img src="/assets/hero/glass-shake.webp" alt="A glass of VedikCare chocolate protein shake" width="416" height="915" loading="lazy" />
            <p className="bento__caption">
              <strong>24 g</strong> protein in one glass
            </p>
          </Reveal>
          {benefits.map((item, index) => (
            <Reveal key={item.title} delay={index * 90} className={`bento__tile bento__tile--${index + 1}`}>
              <span className="bento__icon">
                <Icon name={item.icon} size={26} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
          <Reveal className="bento__who" delay={360}>
            <p className="eyebrow">Who can use it</p>
            <p className="bento__who-line">Made for men &amp; women.</p>
            <p className="bento__note">{benefitNote}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Moments() {
  return (
    <section className="section section--tint" aria-labelledby="moments-title">
      <div className="container">
        <SectionHeading eyebrow="When to use" title="Any moment that *needs protein.*" id="moments-title" />
        <CardGrid items={moments} className="cards--three" />
      </div>
    </section>
  )
}
