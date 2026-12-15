import About from '../components/sections/About'
import { CardGrid } from '../components/sections/Benefits'
import ProductDetails from '../components/sections/ProductDetails'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import { brand } from '../data/brand'
import { trustItems } from '../data/content'

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="About VedikCare."
        text={`${brand.tagline}. Protein made simple — one pre-measured sachet at a time.`}
        image="/assets/product/sachet-torn-body.webp"
        imageAlt="An opened VedikCare sachet"
        crumb="About Us"
      />
      <About />
      <section className="section section--olive" aria-labelledby="promise-title">
        <div className="container">
          <SectionHeading eyebrow="What we stand by" title="Simple, honest nutrition." id="promise-title" />
          <CardGrid items={trustItems} className="cards--four" />
        </div>
      </section>
      <ProductDetails />
    </>
  )
}
