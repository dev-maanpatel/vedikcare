# VedikCare — Protein Powder online store

A multi-page React + Vite shop for **VedikCare Protein Powder (Chocolate, box of 28 single-serve sachets)**. It works from 320 px wide up to large desktops.

## Pages

| Address | Page |
| --- | --- |
| `/` | Home: product-first hero with price and buy buttons, 3D sachet story, ingredients, nutrition, the range, blogs, FAQs |
| `/shop` | All products (Chocolate in stock; Coffee and Vanilla coming soon) |
| `/products/protein-powder-chocolate` | Product details: gallery with zoom, buy box, overview, benefits, nutrition, ingredients, how to use, reviews, FAQs, related |
| `/about` | About VedikCare |
| `/blogs`, `/blogs/<slug>` | Guides written from the pack's own facts |
| `/faq` | All questions |
| `/contact` | Contact details and a message form (opens the visitor's email app) |
| `/cart` | Cart with quantities and totals |
| `/checkout` | Delivery details and payment preference |

A forest-green purchase bar stays at the bottom of every page except the cart and checkout. The header has search, order tracking (by email) and the cart with a live count.

## Technologies

React 19, Vite, Three.js with React Three Fiber (3D scene), plain CSS. Routing is a small built-in History API router (`src/router`), so no extra library is needed.

## Run it

Needs Node.js 20 or newer.

```
npm install
npm run dev
```

Open the address Vite prints (normally http://localhost:5173).

```
npm run build
npm run preview
```

`npm run build` writes the production site to `dist`.

### Hosting

Pages use normal addresses (`/shop`, `/about` …), so the host must send every unknown address to `index.html`:

- Netlify: add a `_redirects` file to `public` with `/* /index.html 200`
- Vercel: add a rewrite of `/(.*)` to `/index.html`
- Apache / Nginx: the usual single-page-app fallback rule

## Folder structure

```
public/            fonts, favicon and every image (logo, sachet, ingredients, glass, how-to frames)
src/
  main.jsx         entry point
  App.jsx          routes, page titles and the shared shell
  router/          History API router, Link component, page paths
  pages/           one file per page
  data/            all text, prices and product facts (edit content here)
  context/         cart state
  hooks/           cart, purchase, scroll, in-view, escape key, reduced motion
  utils/           price formatting, delivery rule, search, fly-to-cart, WebGL check
  components/
    layout/        announcement bar, header, search, footer
    home/          home hero and nutrition band
    product/       gallery, buy box, pincode check, section menu, purchase bar
    shop/          product cards
    cart/          cart drawer, cart line, totals, toast, checkout form
    blog/          blog cards and list
    sections/      trust strip, ingredients, nutrition, benefits, how to use, reviews, FAQs …
    three/         the 3D sachet story
    ui/            icon, reveal, accordion, marquee, stepper, price tag, page banner
  styles/          tokens, base, layout, product, sections, story, cart, shop, home, pages
```

## Changing content

- Price, MRP, pack, gallery, accordions: `src/data/product.js`
- Brand, contact details, menu, footer links: `src/data/brand.js`
- Ingredients, nutrition, benefits, FAQs, 3D story text: `src/data/content.js`
- Blog posts: `src/data/blogs.js`
- Colours and fonts: `src/styles/tokens.css`

## What still needs a backend or a decision

- **Payments.** No payment is taken on the site. "Send order request" opens an email to the store with the order details, and the page says so. To take payments, connect Razorpay through your own server and call it from `src/components/cart/CheckoutForm.jsx`. Never put a Razorpay secret key in this front-end code.
- **Delivery check.** The pincode check applies the published rule (Gujarat only) by pincode prefix. Exact serviceability needs a courier API.
- **Order tracking and accounts.** There are no customer accounts. "Track order" opens an email to the store.
- **Testimonials.** The testimonials section (home and product pages) collects reviews by email until real ones exist. To publish a verified review, add it to `src/data/testimonials.js` (name, city, rating, text) — the section then shows the quotes above the form. Never add invented reviews.
- **Updates sign-up.** The "Recipes, tips & launch updates" card in the footer opens an email to the store; connect it to a mailing-list service when one is chosen.
- **Not published by the brand, so not shown:** phone number, social media links and storage directions.

## Notes

- The 3D scene loads only when it is on screen. It falls back to plain photos if WebGL is unavailable or the visitor prefers reduced motion.
- All product visuals are the original VedikCare sachet, box and ingredient images.
