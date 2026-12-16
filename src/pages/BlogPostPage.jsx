import { useEffect } from 'react'
import BlogList from '../components/blog/BlogList'
import Link from '../router/Link'
import { paths } from '../router/paths'
import { findBlog, readingTime } from '../data/blogs'
import { product } from '../data/product'
import { usePurchase } from '../hooks/usePurchase'
import { formatPrice } from '../utils/format'
import NotFoundPage from './NotFoundPage'

export default function BlogPostPage({ slug }) {
  const post = findBlog(slug)
  const { addToCart } = usePurchase()

  useEffect(() => {
    if (post) document.title = `${post.title} | VedikCare`
  }, [post])

  if (!post) return <NotFoundPage />

  return (
    <>
      <article className="article">
        <header className="article__head">
          <div className="container">
            <nav className="breadcrumb breadcrumb--light" aria-label="Breadcrumb">
              <Link to={paths.home}>Home</Link>
              <span aria-hidden="true">/</span>
              <Link to={paths.blogs}>Blogs</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{post.category}</span>
            </nav>
            <p className="eyebrow">
              {post.category} · {readingTime(post)} min read
            </p>
            <h1>{post.title}</h1>
            <p className="article__lead">{post.excerpt}</p>
          </div>
        </header>
        <div className="container article__body">
          <aside className="article__side">
            <div className="article__media">
              <img className="article__image" src={post.image} alt={post.imageAlt} width="960" height="600" />
            </div>
            <div className="article__cta">
              <p>
                <strong>VedikCare Protein Powder — Chocolate</strong>
                Box of 28 sachets · 24 g protein per sachet
                <span className="article__price">{formatPrice(product.price)}</span>
              </p>
              <button type="button" className="button button--gold button--block" onClick={(event) => addToCart(1, event)}>
                Add to cart
              </button>
              <Link className="article__more" to={paths.product}>
                View product details →
              </Link>
            </div>
          </aside>
          <div className="article__content">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.list && (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.paragraphs?.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </article>
      <section className="section section--tint" aria-labelledby="more-title">
        <div className="container">
          <h2 className="section-title" id="more-title">
            More to read
          </h2>
          <BlogList exclude={post.slug} />
        </div>
      </section>
    </>
  )
}
