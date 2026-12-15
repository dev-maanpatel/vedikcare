import { howTo } from '../../data/content'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import ShakeFrames from './ShakeFrames'

// Three steps, next to the original frames of a shake being mixed.
export default function HowTo() {
  return (
    <section className="section" id="how-to" aria-labelledby="how-title">
      <div className="container how">
        <ShakeFrames />
        <div>
          <SectionHeading align="left" eyebrow="How to use" title="Make your shake." text="One sachet, 200 ml of water or milk and a good shake." id="how-title" />
          <ol className="steps steps--stacked">
            {howTo.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 100} className="step">
                <span className="step__number">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <p className="serving">
            Per 36 g serve · <strong>24 g</strong> protein · <strong>0 g</strong> added sugar · <strong>138</strong> kcal
          </p>
        </div>
      </div>
    </section>
  )
}
