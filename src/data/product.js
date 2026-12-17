const asset = (path) => `/assets/${path}`

export const product = {
  name: 'VedikCare Protein Powder',
  flavour: 'Chocolate',
  title: 'VedikCare Protein Powder | Chocolate Flavour',
  pack: 'Box of 28 sachets × 36 g',
  netWeight: '1,008 g',
  sachets: 28,
  price: 2239.2,
  mrp: 2799,
  maxQuantity: 10,
  codFee: 100,
  summary: '24 g protein per sachet · 138 kcal · Zero added sugar',
}

export const badges = ['No added sugar', 'No artificial sweeteners', 'No fillers', 'Vegetarian']

export const flavours = [
  { id: 'chocolate', name: 'Chocolate', available: true, image: asset('product/chocolate-box-and-sachet-720.webp') },
  { id: 'coffee', name: 'Coffee', available: false, image: asset('product/coffee-box-and-sachet-720.webp') },
  { id: 'vanilla', name: 'Vanilla', available: false, image: asset('product/vanilla-box-and-sachet-720.webp') },
]

// `kind` decides how a slide is drawn: a photo, the ingredient wall or the nutrition card.
export const gallerySlides = [
  { id: 'front', kind: 'image', src: asset('product/sachet-front.webp'), alt: 'VedikCare Protein Powder chocolate sachet, 36 g', thumb: asset('product/sachet-front.webp') },
  { id: 'box', kind: 'image', wide: true, src: asset('product/chocolate-box-and-sachet-720.webp'), srcSet: `${asset('product/chocolate-box-and-sachet-720.webp')} 720w, ${asset('product/chocolate-box-and-sachet-1200.webp')} 1200w`, zoomSrc: asset('product/chocolate-box-and-sachet-1200.webp'), alt: 'What you get: the VedikCare chocolate box of 28 sachets, with one 36 g sachet', thumb: asset('product/chocolate-box-and-sachet-720.webp') },
  { id: 'opened', kind: 'image', src: asset('product/sachet-torn-body.webp'), alt: 'Opened VedikCare sachet', thumb: asset('product/sachet-torn-body.webp') },
  { id: 'shake', kind: 'image', src: asset('hero/glass-shake.webp'), alt: 'A glass of VedikCare chocolate protein shake', thumb: asset('hero/glass-shake.webp') },
  { id: 'milk', kind: 'image', src: asset('hero/glass-milk.webp'), alt: 'A glass of milk, serving suggestion', thumb: asset('hero/glass-milk.webp') },
  { id: 'ingredients', kind: 'ingredients', alt: 'Ingredients in VedikCare Protein Powder', thumb: asset('ingredients/pea.webp') },
  { id: 'facts', kind: 'facts', alt: 'Nutrition at a glance', thumb: null },
]

export const productAccordions = [
  {
    id: 'how',
    title: 'How to use',
    body: 'Empty 1 sachet (approx. 36 g) into 200 ml of water or milk, then shake well or use a blender to mix. Your thick & creamy protein shake is ready. Do not exceed the recommended daily usage.',
  },
  {
    id: 'ingredients',
    title: 'Ingredients',
    body: 'Pea protein isolate, mung bean protein, whey protein concentrate, moringa powder, pumpkin seed powder, fenugreek, vijaysar, monk fruit and a probiotic blend (Bacillus coagulans, MTCC 5856).',
  },
  {
    id: 'safety',
    title: 'Safety warnings',
    body: 'Do not exceed the recommended daily usage. Pregnant or lactating women, and anyone with a food allergy or a medical condition, should consult a healthcare professional before use. Keep out of reach of children.',
  },
  {
    id: 'allergens',
    title: 'Allergens',
    body: 'Contains milk. May contain traces of soy & nuts.',
  },
]

export const productInfo = [
  ['Marketer', 'Vedik Nutra (OPC) Pvt. Ltd.'],
  ['Marketer address', 'FL-602, Swarnvilla-1, Opp. Swarsangini, Vesu, Surat, Chorasi, SMC, Gujarat 395007'],
  ['Marketer FSSAI licence', '10726997001000'],
  ['Manufacturer', 'S. B. Biotech Herbals Pvt. Ltd.'],
  ['Manufacturer address', '16, G.I.D.C., Kabilpore, Navsari-396424 (Guj.), India'],
  ['Manufacturer FSSAI licence', '10718015000161'],
  ['Country of origin', 'India'],
  ['Net weight', '1,008 g'],
]

export const productDetails = [
  ['Product', 'VedikCare Protein Powder'],
  ['Flavour', 'Chocolate'],
  ['Pack', 'Box of 28 sachets × 36 g'],
  ['Net weight', '1,008 g'],
  ['Protein', '24 g per sachet'],
  ['Energy', '138 kcal per sachet'],
  ['Protein sources', 'Pea protein isolate, mung bean protein, whey protein concentrate'],
  ['Botanicals', 'Moringa, pumpkin seed, fenugreek, vijaysar'],
  ['Sweetener', 'Monk fruit (no added sugar, no artificial sweeteners)'],
  ['Probiotic', 'Bacillus coagulans (MTCC 5856), 1 billion CFU per serve'],
  ['Diet', 'Vegetarian · contains milk'],
  ['Allergens', 'Contains milk. May contain traces of soy & nuts.'],
]

// ─── STILL TO BE SUPPLIED BY VEDIKCARE ───────────────────────────────────────────────
// These are not on the current site data, so nothing is invented for them. Leave a value
// as null until the real wording is confirmed (from the printed box or your own policy).
// While null, shoppers see nothing for it; in development (npm run dev) a dashed
// "Missing info" note marks the spot where it will appear.
export const pendingInfo = {
  storage: null, // the storage line printed on the box, e.g. "Store in a cool, dry place…"
  shelfLife: null, // e.g. "Best before 12 months from the date of manufacture"
  deliveryTime: null, // e.g. "Usually 2–4 working days within Gujarat"
  returns: null, // your return / refund / damaged-pack policy, in plain words
}

export const discountPercent = Math.round(((product.mrp - product.price) / product.mrp) * 100)
export const savingPerBox = product.mrp - product.price
