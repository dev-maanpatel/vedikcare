import Link from '../../router/Link'
import { paths } from '../../router/paths'
import { accent } from './SectionHeading'

// The banner at the top of every inner page: words on the left, the page's own
// picture in an arch on the right, ringed by a slowly turning seal.
// fit: 'contain' for cut-out packs and glasses, 'cover' for full studio photos.
export default function PageHero({ eyebrow, title, text, image, imageAlt = '', fit = 'contain', seal = 'VedikCare · Natural wellness · ', crumb, compact = false, children }) {
  return (
    <section className={`page-hero ${image ? 'page-hero--image' : ''} ${compact ? 'page-hero--compact' : ''}`}>
      <div className="page-hero__glow" aria-hidden="true" />
      <div className="container page-hero__inner">
        <div className="page-hero__copy">
          <nav className="breadcrumb breadcrumb--light" aria-label="Breadcrumb">
            <Link to={paths.home}>Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{crumb ?? title}</span>
          </nav>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{accent(title)}</h1>
          {text && <p className="page-hero__text">{text}</p>}
          {children}
        </div>
        {image && (
          <div className="page-hero__art">
            <svg className="page-hero__seal" viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path id="page-seal-path" d="M100 100m-72 0a72 72 0 1 1 144 0a72 72 0 1 1-144 0" />
              </defs>
              <circle cx="100" cy="100" r="96" />
              <text>
                <textPath href="#page-seal-path" textLength="450" lengthAdjust="spacing">
                  {seal}
                </textPath>
              </text>
              <path className="page-hero__seal-leaf" d="M86 114c0-16 10-26 28-28 0 18-10 28-26 28M86 114c6-10 12-16 20-20" />
            </svg>
            <div className={`page-hero__media page-hero__media--${fit}`}>
              <img src={image} alt={imageAlt} width="620" height="908" />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
