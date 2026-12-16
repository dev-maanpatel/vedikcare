import { blogs } from '../../data/blogs'
import BlogCard from './BlogCard'

export default function BlogList({ exclude }) {
  return (
    <>
      <ul className="blog-grid">
        {blogs
          .filter((post) => post.slug !== exclude)
          .map((post, index) => (
            <BlogCard key={post.slug} post={post} delay={index * 90} />
          ))}
      </ul>
      <p className="swipe-hint" aria-hidden="true">
        Swipe to see more →
      </p>
    </>
  )
}
