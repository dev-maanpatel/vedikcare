import { readingTime } from '../../data/blogs'
import Link from '../../router/Link'
import { blogPath } from '../../router/paths'
import Reveal from '../ui/Reveal'

export default function BlogCard({ post, delay = 0 }) {
  return (
    <Reveal as="li" className="blog-card" delay={delay}>
      <Link to={blogPath(post.slug)} className="blog-card__media" tabIndex={-1} aria-hidden="true">
        <img src={post.image} alt="" width="416" height="415" loading="lazy" />
      </Link>
      <div className="blog-card__body">
        <p className="blog-card__meta">
          {post.category} · {readingTime(post)} min read
        </p>
        <h3>
          <Link to={blogPath(post.slug)}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>
        <Link to={blogPath(post.slug)} className="blog-card__more" aria-label={`Read: ${post.title}`}>
          Read more →
        </Link>
      </div>
    </Reveal>
  )
}
