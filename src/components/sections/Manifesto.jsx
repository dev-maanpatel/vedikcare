import { manifesto } from '../../data/content'
import Reveal from '../ui/Reveal'
import { accent } from '../ui/SectionHeading'

// A large statement and three numbered principles, set like a magazine page.
export default function Manifesto() {
  return (
    <section className="manifesto leaf-decor leaf-decor--light" aria-labelledby="manifesto-title">
      <div className="container manifesto__inner">
        <Reveal className="manifesto__head">
          <p className="eyebrow">{manifesto.eyebrow}</p>
          <h2 id="manifesto-title">{accent(manifesto.statement)}</h2>
        </Reveal>
        <ol className="manifesto__list">
          {manifesto.principles.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 120}>
              <span className="manifesto__num" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
