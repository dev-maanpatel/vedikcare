import BlogList from '../components/blog/BlogList'
import HomeHero from '../components/home/HomeHero'
import NutritionBand from '../components/home/NutritionBand'
import Advantage from '../components/sections/Advantage'
import Benefits from '../components/sections/Benefits'
import Faq from '../components/sections/Faq'
import Testimonials from '../components/sections/Testimonials'
import Ingredients from '../components/sections/Ingredients'
import RelatedProducts from '../components/sections/RelatedProducts'
import TrustStrip from '../components/sections/TrustStrip'
import ShakeStory from '../components/three/ShakeStory'
import Marquee from '../components/ui/Marquee'
import SectionHeading from '../components/ui/SectionHeading'
import { marqueeItems } from '../data/content'
import Link from '../router/Link'
import { paths } from '../router/paths'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <TrustStrip />
      <ShakeStory />
      <Marquee items={marqueeItems} />
      <Advantage />
      <Ingredients />
      <NutritionBand />
      <Benefits />
      <RelatedProducts id="shop-range" eyebrow="Shop" title="The VedikCare range." includeCurrent />
      <section className="section" aria-labelledby="home-blogs-title">
        <div className="container">
          <SectionHeading eyebrow="Blogs" title="Guides for your daily protein." id="home-blogs-title" />
          <BlogList />
          <p className="section-more">
            <Link to={paths.blogs}>See all blogs →</Link>
          </p>
        </div>
      </section>
      <Testimonials id="home-reviews" />
      <Faq id="home-faq" limit={5} />
    </>
  )
}
