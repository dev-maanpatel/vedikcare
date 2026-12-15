import Faq from '../components/sections/Faq'
import PageHero from '../components/ui/PageHero'

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQs" title="Questions, answered." text="Everything about the sachets, delivery, payment and your order." crumb="FAQs" image="/assets/product/sachet-front.webp" imageAlt="VedikCare Protein Powder chocolate sachet" />
      <Faq headingLevel="none" />
    </>
  )
}
