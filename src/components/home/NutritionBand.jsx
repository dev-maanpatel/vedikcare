import { nutritionHighlights } from '../../data/content'
import Link from '../../router/Link'
import { paths } from '../../router/paths'
import CountUp from '../ui/CountUp'
import Reveal from '../ui/Reveal'

// A full-width band with the four numbers that matter, linking to the full table.
export default function NutritionBand() {
  return (
    <section className="band leaf-decor leaf-decor--light" aria-labelledby="band-title">
      <div className="container band__inner">
        <Reveal className="band__copy">
          <p className="eyebrow">Per 36 g sachet</p>
          <h2 id="band-title">
            Complete nutrition <em>in every serve.</em>
          </h2>
          <Link to={`${paths.product}#nutrition`} className="button button--light">
            See full nutrition table
          </Link>
        </Reveal>
        <ul className="band__stats">
          {nutritionHighlights.map((item, index) => (
            <Reveal as="li" key={item.label} delay={index * 90}>
              <CountUp value={item.value} />
              <span>{item.label}</span>
            </Reveal>
          ))}
        </ul>
        <img className="band__pack" src="/assets/product/sachet-torn-body.webp" alt="" width="620" height="908" loading="lazy" />
      </div>
    </section>
  )
}
