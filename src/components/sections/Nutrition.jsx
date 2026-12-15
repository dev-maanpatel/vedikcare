import { nutritionHighlights, nutritionNote, nutritionRows } from '../../data/content'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function Nutrition() {
  return (
    <section className="section" id="nutrition" aria-labelledby="nutrition-title">
      <div className="container">
        <SectionHeading eyebrow="Nutrition per 36 g sachet" title="Complete nutrition in every serve." id="nutrition-title" />
        <ul className="highlights">
          {nutritionHighlights.map((item, index) => (
            <Reveal as="li" key={item.label} delay={index * 80} className="highlight">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </Reveal>
          ))}
        </ul>
        <Reveal className="table-card">
          <h3>Nutrition information</h3>
          <p className="table-card__sub">Serving size: 36 g · 28 per pack</p>
          <div className="table-scroll" tabIndex={0} role="region" aria-label="Nutrition information table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Nutrient</th>
                  <th scope="col">Per 100 g</th>
                  <th scope="col">Per serve</th>
                  <th scope="col">%RDA</th>
                </tr>
              </thead>
              <tbody>
                {nutritionRows.map(([nutrient, per100, perServe, rda]) => (
                  <tr key={nutrient}>
                    <th scope="row">{nutrient}</th>
                    <td>{per100}</td>
                    <td>{perServe}</td>
                    <td>{rda}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="table-card__note">{nutritionNote}</p>
        </Reveal>
      </div>
    </section>
  )
}
