import { discountPercent, pendingInfo, product, productDetails, productInfo } from '../../data/product'
import { formatPrice } from '../../utils/format'
import MissingInfo from '../ui/MissingInfo'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const PROTEIN_PER_SACHET = 24 // g, from the label
const SACHET_GRAMS = 36

function DetailList({ rows }) {
  return (
    <dl className="details">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

// What one box holds and what it works out to — every figure comes from the label and the price.
function PackValue() {
  const proteinPerBox = PROTEIN_PER_SACHET * product.sachets
  const perSachet = Math.round((product.price / product.sachets) * 100) / 100
  const perGramProtein = Math.round((product.price / proteinPerBox) * 100) / 100
  const contents = [
    { value: product.sachets, unit: 'sachets', label: 'Sealed, single-serve' },
    { value: SACHET_GRAMS, unit: 'g', label: 'In every sachet' },
    { value: product.netWeight.replace(' g', ''), unit: 'g', label: 'Net weight per box' },
    { value: proteinPerBox, unit: 'g', label: 'Protein per box' },
  ]

  return (
    <Reveal className="pack-value">
      <div className="pack-value__media">
        <img
          src="/assets/product/chocolate-box-and-sachet-720.webp"
          srcSet="/assets/product/chocolate-box-and-sachet-720.webp 720w, /assets/product/chocolate-box-and-sachet-1200.webp 1200w"
          sizes="(min-width: 900px) 40vw, 92vw"
          alt="One VedikCare chocolate box of 28 sachets, next to a single 36 g sachet"
          width="720"
          height="405"
          loading="lazy"
        />
      </div>
      <div className="pack-value__body">
        <h3>In one box</h3>
        <ul className="pack-value__contents">
          {contents.map((item) => (
            <li key={item.label}>
              <strong>
                {item.value}
                <small>{item.unit}</small>
              </strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
        <dl className="pack-value__price">
          <div>
            <dt>Price per box</dt>
            <dd>
              {formatPrice(product.price)} <s>{formatPrice(product.mrp)}</s> <em>{discountPercent}% off</em>
            </dd>
          </div>
          <div>
            <dt>Per sachet</dt>
            <dd>
              {formatPrice(perSachet)} <span>for {PROTEIN_PER_SACHET} g protein</span>
            </dd>
          </div>
          <div>
            <dt>Per gram of protein</dt>
            <dd>{formatPrice(perGramProtein)}</dd>
          </div>
        </dl>
        <p className="pack-value__note">Chocolate flavour · sold as a box of 28 — sachets are not sold individually.</p>
      </div>
    </Reveal>
  )
}

export default function ProductDetails() {
  return (
    <section className="section" id="details" aria-labelledby="details-title">
      <div className="container">
        <SectionHeading eyebrow="Product details" title="Everything in the *box.*" id="details-title" />
        <PackValue />
        <div className="details-grid">
          <Reveal className="panel">
            <h3>Product details</h3>
            <DetailList rows={productDetails} />
          </Reveal>
          <Reveal className="panel" delay={100}>
            <h3>Product information</h3>
            <DetailList rows={productInfo} />
            {pendingInfo.storage || pendingInfo.shelfLife ? (
              <DetailList
                rows={[
                  ...(pendingInfo.storage ? [['Storage', pendingInfo.storage]] : []),
                  ...(pendingInfo.shelfLife ? [['Shelf life', pendingInfo.shelfLife]] : []),
                ]}
              />
            ) : (
              <MissingInfo what="Storage instructions and shelf life" />
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
