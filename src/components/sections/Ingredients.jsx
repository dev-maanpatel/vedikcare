import { ingredientHighlights, ingredients, probiotic } from '../../data/content'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function Ingredients() {
  return (
    <section className="section section--tint" id="ingredients" aria-labelledby="inside-title">
      <div className="container">
        <SectionHeading
          eyebrow="What’s inside"
          title="Proteins, herbs & probiotics."
          text="A powerful blend of plant and dairy proteins, traditional Indian botanicals and a probiotic — sweetened naturally with monk fruit."
          id="inside-title"
        />
        <ul className="ingredients">
          {ingredients.map((item, index) => (
            <Reveal as="li" key={item.name} delay={(index % 4) * 70} className="ingredient">
              <img src={item.image} alt="" width="180" height="180" loading="lazy" />
              <h3>{item.name}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
          <Reveal as="li" delay={210} className="ingredient ingredient--badge">
            <span className="ingredient__badge">
              <strong>1B</strong>
              <small>CFU</small>
            </span>
            <h3>{probiotic.name}</h3>
            <p>{probiotic.text}</p>
          </Reveal>
        </ul>
        <ul className="pills">
          {ingredientHighlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
