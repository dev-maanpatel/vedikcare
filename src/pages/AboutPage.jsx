import About from '../components/sections/About'
import Compare from '../components/sections/Compare'
import Ingredients from '../components/sections/Ingredients'
import Manifesto from '../components/sections/Manifesto'
import ProductDetails from '../components/sections/ProductDetails'
import TrustStrip from '../components/sections/TrustStrip'
import PageHero from '../components/ui/PageHero'
import { brand } from '../data/brand'

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="About *VedikCare.*"
        text={`${brand.tagline}. Protein made simple — one pre-measured sachet at a time.`}
        image="/assets/product/sachet-torn-body.webp"
        imageAlt="An opened VedikCare sachet"
        seal="Made in India · Natural wellness · "
        crumb="About Us"
      />
      <About />
      <Manifesto />
      <Ingredients />
      <Compare />
      <TrustStrip />
      <ProductDetails />
    </>
  )
}
