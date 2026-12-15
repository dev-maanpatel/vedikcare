import { advantage } from '../../data/content'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function Advantage() {
  return (
    <section className="section" id="advantage" aria-labelledby="advantage-title">
      <div className="container advantage">
        <Reveal className="advantage__visual">
          <img src="/assets/product/sachet-torn-body.webp" alt="Opened VedikCare sachet" width="620" height="908" loading="lazy" />
          <span className="advantage__tag">36 g · pre-measured</span>
        </Reveal>
        <div>
          <SectionHeading align="left" eyebrow={advantage.eyebrow} title={advantage.title} text={advantage.text} id="advantage-title" />
          <ul className="advantage__list">
            {advantage.items.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 80} className="advantage__item">
                <span className="icon-circle">
                  <Icon name={item.icon} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
