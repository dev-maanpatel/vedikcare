import BlogList from '../components/blog/BlogList'
import PageHero from '../components/ui/PageHero'

export default function BlogsPage() {
  return (
    <>
      <PageHero eyebrow="Blogs" title="Guides for your *daily protein.*" text="How to use it, what’s inside and why we chose sachets — straight from the pack." crumb="Blogs" image="/assets/hero/glass-shake.webp" imageAlt="A glass of chocolate protein shake" seal="Read · Mix · Enjoy · " />
      <section className="section section--tight">
        <div className="container">
          <BlogList />
        </div>
      </section>
    </>
  )
}
