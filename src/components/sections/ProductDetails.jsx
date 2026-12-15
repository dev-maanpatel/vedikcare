import { ordering } from '../../data/content'
import { productDetails, productInfo } from '../../data/product'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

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

export default function ProductDetails() {
  return (
    <section className="section" id="details" aria-labelledby="details-title">
      <div className="container">
        <SectionHeading eyebrow="Product details" title="Everything in the box." id="details-title" />
        <div className="details-grid">
          <Reveal className="panel">
            <h3>Product details</h3>
            <DetailList rows={productDetails} />
          </Reveal>
          <div className="details-side">
            <Reveal className="panel" delay={100}>
              <h3>Product information</h3>
              <DetailList rows={productInfo} />
            </Reveal>
            <ul className="ordering">
              {ordering.map((item, index) => (
                <Reveal as="li" key={item.title} delay={index * 80} className="ordering__item">
                  <span className="icon-circle">
                    <Icon name={item.icon} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
