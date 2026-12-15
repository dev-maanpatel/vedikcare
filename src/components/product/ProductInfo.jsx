import { productAccordions } from '../../data/product'
import Accordion from '../ui/Accordion'

// How to use, ingredients, safety and allergens.
// On desktop this sits under the gallery, so neither column of the purchase area is left empty.
export default function ProductInfo() {
  return (
    <div className="product__info">
      <h2 className="visually-hidden">Product information</h2>
      <Accordion items={productAccordions} initial="how" variant="boxed" />
    </div>
  )
}
