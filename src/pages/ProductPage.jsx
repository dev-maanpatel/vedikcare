import BuyBox from '../components/product/BuyBox'
import Gallery from '../components/product/Gallery'
import ProductInfo from '../components/product/ProductInfo'
import SectionNav from '../components/product/SectionNav'
import Benefits, { Moments } from '../components/sections/Benefits'
import Faq from '../components/sections/Faq'
import HowToOrder from '../components/sections/HowToOrder'
import HowTo from '../components/sections/HowTo'
import Ingredients from '../components/sections/Ingredients'
import Nutrition from '../components/sections/Nutrition'
import ProductDetails from '../components/sections/ProductDetails'
import RelatedProducts from '../components/sections/RelatedProducts'
import Testimonials from '../components/sections/Testimonials'
import TrustStrip from '../components/sections/TrustStrip'

const sections = [
  { id: 'details', label: 'Overview' },
  { id: 'how-to-order', label: 'Ordering' },
  { id: 'benefits', label: 'Benefits' },
  { id: 'nutrition', label: 'Nutrition' },
  { id: 'ingredients', label: 'Ingredients' },
  { id: 'how-to', label: 'How to use' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faq', label: 'FAQs' },
  { id: 'related', label: 'Related' },
]

export default function ProductPage() {
  return (
    <>
      <section className="product container" aria-label="Product">
        <Gallery />
        <BuyBox />
        <ProductInfo />
      </section>
      <TrustStrip />
      <SectionNav items={sections} />
      <ProductDetails />
      <HowToOrder />
      <Benefits />
      <Nutrition />
      <Ingredients />
      <HowTo />
      <Moments />
      <Testimonials />
      <Faq />
      <RelatedProducts />
    </>
  )
}
