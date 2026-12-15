import { trustItems } from '../../data/content'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'

export default function TrustStrip() {
  return (
    <section className="trust" aria-label="Why shop with us">
      <ul className="container trust__list">
        {trustItems.map((item, index) => (
          <Reveal as="li" key={item.title} delay={index * 70} className="trust__item">
            <span className="trust__icon">
              <Icon name={item.icon} />
            </span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
