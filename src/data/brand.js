import { paths } from '../router/paths'

export const brand = {
  name: 'VedikCare',
  tagline: 'Natural Wellness & Diet Support',
  logo: '/assets/brand/logo-wordmark.webp',
  logoLight: '/assets/brand/logo-wordmark-cream.webp',
  logoMark: '/assets/brand/logo-mark.webp',
  email: 'contact@vedikcare.in',
  altEmail: 'info.vedikcare@gmail.com',
  // WhatsApp number in international format, digits only (91 = India). TODO: replace with the real number.
  whatsapp: '916351971918',
  city: 'Surat, Gujarat',
  company: 'Vedik Nutra (OPC) Pvt. Ltd.',
  address: 'FL-602, Swarnvilla-1, Opp. Swarsangini, Vesu, Surat, Chorasi, SMC, Gujarat 395007',
  license: '10726997001000',
  maker: 'S. B. Biotech Herbals Pvt. Ltd.',
  makerAddress: '16, G.I.D.C., Kabilpore, Navsari-396424 (Guj.), India',
  makerLicense: '10718015000161',
}

// A wa.me chat link to the brand's WhatsApp, with a ready-written first message.
export const whatsappHref = (message) => `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`

export const trackOrderHref = whatsappHref('Hi VedikCare, I would like an update on my order. My name and mobile number: ')

export const navLinks = [
  { to: paths.shop, label: 'Shop' },
  { to: paths.about, label: 'About Us' },
  { to: paths.blogs, label: 'Blogs' },
  { to: paths.faq, label: 'FAQs' },
  { to: paths.contact, label: 'Contact' },
]

export const announcements = [
  'Free delivery on every prepaid order',
  '24 g protein · 0 g added sugar · single-serve sachets',
  'Now delivering across Gujarat · order on WhatsApp',
]

export const footerGroups = [
  {
    title: 'Shop',
    links: [
      { to: paths.product, label: 'Protein Powder — Chocolate' },
      { to: paths.shop, label: 'All products' },
      { to: `${paths.shop}#coming-soon`, label: 'New flavours' },
      { to: paths.cart, label: 'Your cart' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { to: paths.about, label: 'About VedikCare' },
      { to: `${paths.product}#ingredients`, label: 'Ingredients' },
      { to: `${paths.product}#nutrition`, label: 'Nutrition' },
      { to: `${paths.product}#how-to`, label: 'How to use' },
      { to: paths.blogs, label: 'Blogs' },
    ],
  },
  {
    title: 'Help',
    links: [
      { to: paths.faq, label: 'FAQs' },
      { to: paths.contact, label: 'Contact us' },
      { to: trackOrderHref, label: 'Track my order' },
    ],
  },
]
