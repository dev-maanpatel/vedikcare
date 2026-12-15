import { blogs } from '../data/blogs'
import { faqs, ingredients, probiotic } from '../data/content'
import { product } from '../data/product'
import { blogPath, paths } from '../router/paths'

// Everything a visitor can search for, each with the page it opens.
const entries = [
  { type: 'Product', title: `${product.name} — ${product.flavour}`, text: `${product.pack} ${product.summary} protein powder sachet buy`, to: paths.product },
  { type: 'Page', title: 'Shop all products', text: 'shop products flavours coffee vanilla coming soon', to: paths.shop },
  { type: 'Page', title: 'Nutrition information', text: 'nutrition protein energy kcal sugar fat fibre sodium RDA table', to: `${paths.product}#nutrition` },
  { type: 'Page', title: 'How to use', text: 'how to use make shake mix water milk 200 ml', to: `${paths.product}#how-to` },
  { type: 'Page', title: 'About VedikCare', text: 'about company brand marketer manufacturer FSSAI', to: paths.about },
  { type: 'Page', title: 'Contact us', text: 'contact email address help support', to: paths.contact },
  { type: 'Page', title: 'Your cart', text: 'cart bag basket checkout order', to: paths.cart },
  ...ingredients.map((item) => ({ type: 'Ingredient', title: item.name, text: item.text, to: `${paths.product}#ingredients` })),
  { type: 'Ingredient', title: probiotic.name, text: `${probiotic.text} probiotic gut`, to: `${paths.product}#ingredients` },
  ...faqs.map((faq) => ({ type: 'FAQ', title: faq.question, text: faq.answer, to: paths.faq })),
  ...blogs.map((post) => ({ type: 'Blog', title: post.title, text: `${post.excerpt} ${post.category}`, to: blogPath(post.slug) })),
]

// Every word typed must appear somewhere in the entry; title matches rank first.
export function search(query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (words.length === 0) return []
  return entries
    .map((entry) => {
      const title = entry.title.toLowerCase()
      const haystack = `${title} ${entry.text.toLowerCase()} ${entry.type.toLowerCase()}`
      if (!words.every((word) => haystack.includes(word))) return null
      const score = words.filter((word) => title.includes(word)).length
      return { ...entry, score }
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
}

export const searchSuggestions = ['protein', 'chocolate', 'probiotic', 'delivery', 'how to use']
