import { brand } from '../../data/brand'
import Reveal from '../ui/Reveal'

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container about">
        <Reveal className="about__logo">
          <img src={brand.logoMark} alt="" width="326" height="220" loading="lazy" />
        </Reveal>
        <Reveal className="about__text" delay={100}>
          <p className="eyebrow">About VedikCare</p>
          <h2 id="about-title">
            Natural wellness <em>&amp; diet support.</em>
          </h2>
          <p>
            VedikCare brings plant and dairy proteins together with traditional Indian botanicals — moringa, pumpkin seed, fenugreek and vijaysar — and a probiotic, in a single-serve sachet sweetened naturally with monk fruit.
          </p>
          <p>
            Marketed by {brand.company} from {brand.city}, and made in India by {brand.maker}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
