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
          <span className="advantage__float advantage__float--a" aria-hidden="true">28 sachets</span>
          <span className="advantage__float advantage__float--b" aria-hidden="true">0 scoops</span>
        </Reveal>
        <div>
          <SectionHeading align="left" eyebrow={advantage.eyebrow} title={advantage.title} text={advantage.text} id="advantage-title" />
          <ul className="advantage__list">
            {advantage.items.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 80} className="advantage__item">
                <span className="advantage__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>
                    <Icon name={item.icon} size={18} />
                    {item.title}
                  </h3>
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
