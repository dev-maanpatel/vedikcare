import { nutritionHighlights, nutritionNote, nutritionRows } from '../../data/content'
import { product, productAccordions } from '../../data/product'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

// How the label groups its rows: sub-nutrients sit indented under their parent,
// and the two headline rows are set in bold.
const INDENT = { 'Total sugar': 1, 'Added sugar': 2, 'Dietary fibre': 1, 'Saturated fat': 1, 'Trans fat': 1 }
// The full ingredient list, word for word from the label data.
const ingredientList = productAccordions.find((item) => item.id === 'ingredients')?.body

const KEY = new Set(['Energy', 'Protein'])
// A heavier rule above the rows that start a new group, as on a printed label.
const GROUP_START = new Set(['Carbohydrate', 'Total fat', 'Cholesterol', 'Probiotic (B. coagulans)'])

export default function Nutrition() {
  return (
    <section className="section" id="nutrition" aria-labelledby="nutrition-title">
      <div className="container">
        <SectionHeading eyebrow="Nutrition per 36 g sachet" title="Complete nutrition in *every serve.*" id="nutrition-title" />

        <div className="nutrition-layout">
          <Reveal className="nutrition-label">
            <div className="nutrition-label__head">
              <h3>Nutrition information</h3>
              <dl>
                <div>
                  <dt>Serving size</dt>
                  <dd>1 sachet (36 g)</dd>
                </div>
                <div>
                  <dt>Servings per pack</dt>
                  <dd>{product.sachets}</dd>
                </div>
              </dl>
            </div>
            <div className="nutrition-label__scroll" tabIndex={0} role="region" aria-label="Nutrition information table">
              <div className="nutrition-label__scroll">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Nutrient</th>
                      <th scope="col">Per 100 g</th>
                      <th scope="col">Per serve</th>
                      <th scope="col">%RDA*</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nutritionRows.map(([nutrient, per100, perServe, rda]) => (
                      <tr
                        key={nutrient}
                        className={[KEY.has(nutrient) && 'is-key', GROUP_START.has(nutrient) && 'is-group', INDENT[nutrient] && `is-indent-${INDENT[nutrient]}`]
                          .filter(Boolean)
                          .join(' ')}
                      >
                        <th scope="row">{nutrient}</th>
                        <td>{per100}</td>
                        <td>{perServe}</td>
                        <td>{rda}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="nutrition-label__note">* {nutritionNote}</p>
          </Reveal>

          <div className="nutrition-side">
            <ul className="highlights">
              {nutritionHighlights.map((item, index) => (
                <Reveal as="li" key={item.label} delay={index * 80} className="highlight">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </Reveal>
              ))}
            </ul>
            {ingredientList && (
              <Reveal className="nutrition-allergens nutrition-ingredients" delay={100}>
                <h3>Ingredients</h3>
                <p>{ingredientList}</p>
              </Reveal>
            )}
            <Reveal className="nutrition-allergens" delay={160}>
              <h3>Allergen information</h3>
              <p>
                <strong>Contains milk.</strong> May contain traces of soy &amp; nuts.
              </p>
              <p className="nutrition-allergens__diet">
                <i className="veg-dot" aria-hidden="true" /> 100% vegetarian
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
