// Every page of the store lives at one of these addresses.
export const paths = {
  home: '/',
  shop: '/shop',
  product: '/products/protein-powder-chocolate',
  about: '/about',
  blogs: '/blogs',
  contact: '/contact',
  faq: '/faq',
  cart: '/cart',
  checkout: '/checkout',
}

export const blogPath = (slug) => `${paths.blogs}/${slug}`
