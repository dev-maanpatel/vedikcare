import Faq from '../components/sections/Faq'
import PageHero from '../components/ui/PageHero'

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQs" title="Questions, *answered.*" text="Everything about the sachets, delivery, payment and your order." crumb="FAQs" image="/assets/hero/glass-milk.webp" imageAlt="A glass of milk to mix the sachet with" seal="Ask us anything · " />
      <Faq headingLevel="none" full />
    </>
  )
}
