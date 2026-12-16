import { newFlavours } from '../../data/content'
import { ComingSoonCard, ProductCard } from '../shop/ProductCard'
import SectionHeading from '../ui/SectionHeading'

// The full VedikCare range: the chocolate box on sale and the flavours announced next.
export default function RelatedProducts({ id = 'related', eyebrow = 'The range', title = 'More from *VedikCare.*', includeCurrent = false, tone = 'tint' }) {
  return (
    <section className={`section section--${tone}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHeading eyebrow={eyebrow} title={title} id={`${id}-title`} />
        <ul className="product-grid">
          {includeCurrent && <ProductCard />}
          {newFlavours.items.map((item, index) => (
            <ComingSoonCard key={item.name} item={item} delay={(index + 1) * 100} />
          ))}
        </ul>
        <p className="swipe-hint" aria-hidden="true">
          Swipe to see more →
        </p>
      </div>
    </section>
  )
}
