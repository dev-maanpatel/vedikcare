import { comparison } from '../../data/content'
import { discountPercent, product } from '../../data/product'
import { usePurchase } from '../../hooks/usePurchase'
import { formatPrice } from '../../utils/format'
import Link from '../../router/Link'
import { paths } from '../../router/paths'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

// Side-by-side: the sachet next to a typical tub of protein powder, with the box
// itself (price and Add to cart) beside the table.
export default function Compare() {
  const [ours, theirs] = comparison.columns
  const { addToCart } = usePurchase()
  return (
    <section className="section compare-section leaf-decor" aria-labelledby="compare-title">
      <div className="container">
        <SectionHeading eyebrow={comparison.eyebrow} title={comparison.title} text={comparison.text} id="compare-title" />
        <div className="compare-layout">
          <Reveal className="compare">
            <table className="compare__table">
              <thead>
                <tr>
                  <th scope="col" className="compare__label-head">
                    {comparison.labelHeading}
                  </th>
                  <th scope="col" className="compare__ours">
                    <span className="compare__cell">
                      <img src="/assets/product/sachet-front.webp" alt="" width="62" height="91" loading="lazy" />
                      {ours}
                    </span>
                  </th>
                  <th scope="col" className="compare__theirs">{theirs}</th>
                </tr>
              </thead>
              <tbody>
                {comparison.rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td className="compare__ours">
                      <span className="compare__cell">
                        <span className="compare__mark compare__mark--yes">
                          <Icon name="check" size={14} strokeWidth={2.4} />
                        </span>
                        {row.ours}
                      </span>
                    </td>
                    <td className="compare__theirs">{row.theirs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <Reveal as="aside" className="compare__aside" delay={120} aria-label="Buy VedikCare Protein Powder">
            <img src="/assets/product/chocolate-box-and-sachet-720.webp" alt="VedikCare chocolate protein powder box of 28 sachets" width="720" height="405" loading="lazy" />
            <div className="compare__aside-body">
              <p className="compare__aside-name">
                {product.name} <span>{product.flavour} · box of 28</span>
              </p>
              <p className="compare__aside-price">
                <strong>{formatPrice(product.price)}</strong> <s>{formatPrice(product.mrp)}</s> <em>{discountPercent}% off</em>
              </p>
              <button type="button" className="button button--gold button--block" onClick={(event) => addToCart(1, event)}>
                <Icon name="bag" size={18} /> Add to cart
              </button>
              <Link to={paths.product} className="compare__aside-link">
                Try the sachet — see full details <Icon name="arrow" size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
