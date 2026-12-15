import { useEffect } from 'react'
import CartDrawer from './components/cart/CartDrawer'
import CartToast from './components/cart/CartToast'
import AnnouncementBar from './components/layout/AnnouncementBar'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'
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
  [paths.shop]: { page: ShopPage, title: `Shop | ${SITE}` },
  [paths.product]: { page: ProductPage, title: `VedikCare Protein Powder | Chocolate Flavour | Box of 28 sachets` },
  [paths.about]: { page: AboutPage, title: `About Us | ${SITE}` },
  [paths.blogs]: { page: BlogsPage, title: `Blogs | ${SITE}` },
  [paths.contact]: { page: ContactPage, title: `Contact Us | ${SITE}` },
  [paths.faq]: { page: FaqPage, title: `FAQs | ${SITE}` },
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

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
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
          <StickyBuyBar />
        </>
      )}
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
