import { useEffect } from 'react'
import CartDrawer from './components/cart/CartDrawer'
import CartToast from './components/cart/CartToast'
import AnnouncementBar from './components/layout/AnnouncementBar'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'
import ScrollProgress from './components/layout/ScrollProgress'
import WhatsAppButton from './components/layout/WhatsAppButton'
import StickyBuyBar from './components/product/StickyBuyBar'
import { CartProvider } from './context/CartProvider'
import AboutPage from './pages/AboutPage'
import BlogPostPage from './pages/BlogPostPage'
import BlogsPage from './pages/BlogsPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import ContactPage from './pages/ContactPage'
import FaqPage from './pages/FaqPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import ProductPage from './pages/ProductPage'
import ShopPage from './pages/ShopPage'
import { paths } from './router/paths'
import { RouterProvider } from './router/RouterProvider'
import { useRouter } from './router/useRouter'

const SITE = 'VedikCare'

const routes = {
  [paths.home]: { page: HomePage, title: 'VedikCare Protein Powder – Chocolate | One sachet. One perfect shake.' },
  [paths.shop]: { page: ShopPage, title: `Shop | ${SITE}`, description: 'Shop VedikCare Protein Powder: chocolate flavour in stock, coffee and vanilla coming soon. 24 g protein per sachet.' },
  [paths.product]: { page: ProductPage, title: `VedikCare Protein Powder | Chocolate Flavour | Box of 28 sachets` },
  [paths.about]: { page: AboutPage, title: `About Us | ${SITE}`, description: 'VedikCare: plant and dairy proteins with Indian botanicals and a probiotic, in single-serve sachets sweetened with monk fruit.' },
  [paths.blogs]: { page: BlogsPage, title: `Blogs | ${SITE}`, description: 'Guides for your daily protein: how to make the shake, what is inside the sachet and why single-serve.' },
  [paths.contact]: { page: ContactPage, title: `Contact Us | ${SITE}`, description: 'Contact VedikCare on WhatsApp or email about your order, delivery or the product.' },
  [paths.faq]: { page: FaqPage, title: `FAQs | ${SITE}`, description: 'Answers about VedikCare sachets, ingredients, delivery, cash on delivery, invoices and order tracking.' },
  [paths.cart]: { page: CartPage, title: `Your Cart | ${SITE}`, hideBar: true },
  [paths.checkout]: { page: CheckoutPage, title: `Checkout | ${SITE}`, hideBar: true },
}

function resolve(path) {
  if (routes[path]) return routes[path]
  if (path.startsWith(`${paths.blogs}/`)) {
    const slug = path.slice(paths.blogs.length + 1)
    return { page: BlogPostPage, props: { slug }, title: null }
  }
  return { page: NotFoundPage, title: `Page not found | ${SITE}` }
}

function Shell() {
  const { path } = useRouter()
  const route = resolve(path)
  const Page = route.page

  useEffect(() => {
    if (route.title) document.title = route.title
  }, [route.title])

  // Each page sets its own search description; pages without one keep the site default.
  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]')
    if (!meta) return
    if (!meta.dataset.default) meta.dataset.default = meta.content
    meta.content = route.description ?? meta.dataset.default
  }, [route.description])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <AnnouncementBar />
      <Header />
      <main id="main" tabIndex={-1}>
        <div className="page" key={path}>
          <Page {...route.props} />
        </div>
      </main>
      <Footer />
      {!route.hideBar && (
        <>
          <div className="bar-space" aria-hidden="true" />
          <StickyBuyBar key={path} />
        </>
      )}
      <WhatsAppButton raised={!route.hideBar} />
      <CartToast />
      <CartDrawer />
    </>
  )
}

export default function App() {
  return (
    <RouterProvider>
      <CartProvider>
        <Shell />
      </CartProvider>
    </RouterProvider>
  )
}
