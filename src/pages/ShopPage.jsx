import Advantage from '../components/sections/Advantage'
import TrustStrip from '../components/sections/TrustStrip'
import { ComingSoonCard, ProductCard } from '../components/shop/ProductCard'
import PageHero from '../components/ui/PageHero'
import { newFlavours } from '../data/content'

export default function ShopPage() {
  return (
    <>
      <PageHero
        eyebrow="Shop"
        title="Protein, one *sachet at a time.*"
        text="24 g protein per single-serve sachet. No added sugar, no artificial sweeteners, no fillers."
        image="/assets/product/chocolate-box-and-sachet-720.webp"
        fit="cover"
        seal="28 sachets · 24 g protein · "
        imageAlt="VedikCare Protein Powder chocolate: a box of 28 sachets and a single sachet"
        crumb="Shop"
      />
      <section className="section section--tight" aria-labelledby="shop-title">
        <div className="container">
          <div className="shop-head">
            <h2 id="shop-title">All products</h2>
            <p>1 product in stock · 2 flavours coming soon</p>
          </div>
          <ul className="product-grid" id="coming-soon">
            <ProductCard />
            {newFlavours.items.map((item, index) => (
              <ComingSoonCard key={item.name} item={item} delay={(index + 1) * 100} />
            ))}
          </ul>
          <p className="swipe-hint" aria-hidden="true">Swipe to see more →</p>
        </div>
      </section>
      <TrustStrip />
      <Advantage />
    </>
  )
}
