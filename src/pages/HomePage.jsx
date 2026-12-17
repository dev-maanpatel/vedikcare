import BlogList from '../components/blog/BlogList'
import HomeHero from '../components/home/HomeHero'
import NutritionBand from '../components/home/NutritionBand'
import Advantage from '../components/sections/Advantage'
import Benefits from '../components/sections/Benefits'
import Compare from '../components/sections/Compare'
import Faq from '../components/sections/Faq'
import HowToOrder from '../components/sections/HowToOrder'
import PrepVideo from '../components/sections/PrepVideo'
import Testimonials from '../components/sections/Testimonials'
import Ingredients from '../components/sections/Ingredients'
import RelatedProducts from '../components/sections/RelatedProducts'
import TrustStrip from '../components/sections/TrustStrip'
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
      <PrepVideo />
      <Marquee items={marqueeItems} />
      <Advantage />
      <Compare />
      <Ingredients />
      <NutritionBand />
      <Benefits />
      <RelatedProducts id="shop-range" eyebrow="Shop" title="The VedikCare *range.*" tone="peach" includeCurrent />
      <section className="section" aria-labelledby="home-blogs-title">
        <div className="container">
          <SectionHeading eyebrow="Blogs" title="Guides for your *daily protein.*" id="home-blogs-title" />
          <BlogList />
          <p className="section-more">
            <Link to={paths.blogs}>See all blogs →</Link>
          </p>
        </div>
      </section>
      <Testimonials id="home-reviews" />
      <HowToOrder id="home-ordering" tone="plain" />
      <Faq id="home-faq" limit={5} />
    </>
  )
}
