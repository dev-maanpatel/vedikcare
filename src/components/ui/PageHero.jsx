import Link from '../../router/Link'
import { paths } from '../../router/paths'

// The full-width banner at the top of every inner page.
export default function PageHero({ eyebrow, title, text, image, imageAlt = '', crumb, children }) {
  return (
    <section className={`page-hero ${image ? 'page-hero--image' : ''}`}>
      <div className="page-hero__glow" aria-hidden="true" />
      <div className="container page-hero__inner">
        <div className="page-hero__copy">
          <nav className="breadcrumb breadcrumb--light" aria-label="Breadcrumb">
            <Link to={paths.home}>Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{crumb ?? title}</span>
          </nav>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {text && <p className="page-hero__text">{text}</p>}
          {children}
        </div>
        {image && (
          <div className="page-hero__media">
            <img src={image} alt={imageAlt} width="620" height="908" />
          </div>
        )}
      </div>
    </section>
  )
}
