const ingredientImage = (name) => `/assets/ingredients/${name}.webp`

export const heroPoints = [
  { value: '24 g', label: 'Protein per sachet' },
  { value: '0 g', label: 'Added sugar' },
  { value: '1 bn', label: 'Probiotic CFU' },
  { value: '36 g', label: 'Single-serve sachet' },
]

export const trustItems = [
  { icon: 'leaf', title: '100% vegetarian', text: 'Contains milk. No fillers.' },
  { icon: 'shield', title: 'FSSAI licensed', text: 'Marketed and made by licensed food businesses.' },
  { icon: 'truck', title: 'Free delivery', text: 'On every prepaid order. Now delivering within Gujarat.' },
  { icon: 'lock', title: 'Pay after confirming', text: 'UPI link on WhatsApp, or cash on delivery.' },
]

export const marqueeItems = [
  'Ek sachet, poora swaad',
  'No added sugar',
  'No artificial sweeteners',
  'No fillers',
  '24 g protein',
  'Single serve',
  'Chocolate flavour',
]

export const advantage = {
  eyebrow: 'The sachet advantage',
  title: 'Skip the *scoop.*',
  text: 'Inside every box are 28 individually packed sachets. Tear one open, mix it with water or milk, and you are ready to enjoy it.',
  items: [
    { icon: 'scoop', title: 'No measuring hassle', text: 'Pre-measured 36 g serving in every sachet — no scoop, no spills, no guesswork.' },
    { icon: 'bag', title: 'Easy to carry', text: 'Slip one in your bag for travel, office or the gym.' },
    { icon: 'shield', title: 'Hygienically packed', text: 'Individually sealed to keep every serve fresh and clean.' },
    { icon: 'target', title: 'Portion control', text: 'The right amount, every time — 24 g protein per sachet.' },
    { icon: 'clock', title: 'Quick & easy', text: 'Just mix, shake and enjoy.' },
  ],
}

export const story = [
  { label: 'Meet it', title: 'One sachet.', text: 'A pre-measured 36 g serving of chocolate protein, sealed fresh.' },
  { label: 'Inside', title: 'What’s inside.', text: 'Pea, mung bean and whey proteins, with moringa, pumpkin seed, fenugreek, vijaysar and monk fruit.' },
  { label: 'Tear', title: 'Tear it open.', text: 'No scoop, no spills, no guesswork.' },
  { label: 'Pour', title: 'Pour it in.', text: 'Empty 1 sachet (approx. 36 g) into 200 ml water or milk.' },
  { label: 'Shake', title: 'Shake and enjoy.', text: 'Shake well or use a blender to mix.' },
]

export const storyBenefits = ['24 g protein', '0 g added sugar', '1 billion CFU probiotic', '138 kcal']

// The preparation video in the "One sachet · One shake" section on the home page.
// TO ADD THE REAL VIDEO: put the file at public/assets/video/vedikcare-preparation.mp4
// (and, optionally, a .webm version beside it). Until that file exists, the section plays
// the 3D sachet animation in the same frame instead.
// chapterStarts: where each step (Meet it, Inside, Tear, Pour, Shake) begins, as a share of
// the video's length — adjust them to match the real footage (e.g. 0.35 = 35% through).
export const prepVideo = {
  mp4: '/assets/video/vedikcare-preparation.mp4',
  webm: '/assets/video/vedikcare-preparation.webm',
  poster: '/assets/blog/how-to-shake.webp',
  chapterStarts: [0, 0.2, 0.4, 0.6, 0.8],
}

export const ingredients = [
  { image: ingredientImage('pea'), kind: 'Protein', name: 'Pea Protein Isolate', text: 'A high-quality plant protein source.' },
  { image: ingredientImage('mung'), kind: 'Protein', name: 'Mung Bean Protein', text: 'A natural & light protein for daily nutrition.' },
  { image: ingredientImage('whey'), kind: 'Protein', name: 'Whey Protein Concentrate', text: 'A complete protein with essential amino acids.' },
  { image: ingredientImage('moringa'), kind: 'Superfood', name: 'Moringa Powder', text: 'A nutrient-rich superfood.' },
  { image: ingredientImage('monk'), kind: 'Sweetener', name: 'Monk Fruit', text: 'A plant-based, zero-calorie natural sweetener.' },
  { image: ingredientImage('pumpkin'), kind: 'Superfood', name: 'Pumpkin Seed Powder', text: 'A natural source of protein and nutrients.' },
  { image: ingredientImage('fenugreek'), kind: 'Indian herb', name: 'Fenugreek', text: 'A valued traditional herb in Indian wellness routines.' },
  { image: ingredientImage('vijaysar'), kind: 'Indian herb', name: 'Vijaysar', text: 'A valued traditional herb in Indian wellness routines.' },
]

export const ingredientHighlights = [
  'Multi-source protein blend',
  'Herbal goodness',
  'Naturally sweetened with monk fruit',
  'Probiotic support',
]

export const probiotic = {
  badge: '1B CFU',
  name: 'Probiotic Blend',
  text: 'Bacillus coagulans (MTCC 5856), 1 billion CFU per serving.',
}

export const wallIngredients = ['pea', 'monk', 'pumpkin', 'fenugreek', 'moringa', 'vijaysar'].map(ingredientImage)

export const nutritionHighlights = [
  { value: '24 g', label: 'Protein' },
  { value: '138', label: 'kcal energy' },
  { value: '0 g', label: 'Added sugar' },
  { value: '1 billion', label: 'Probiotic CFU' },
]

export const nutritionRows = [
  ['Energy', '384 kcal', '138 kcal', '6.9%'],
  ['Protein', '66.6 g', '24 g', '44.44%'],
  ['Carbohydrate', '14.3 g', '5.2 g', '1.73%'],
  ['Total sugar', '3.5 g', '1.3 g', '**'],
  ['Added sugar', '0 g', '0 g', '0.0%'],
  ['Dietary fibre', '5.3 g', '1.9 g', '6.33%'],
  ['Total fat', '6.8 g', '2.4 g', '3.58%'],
  ['Saturated fat', '2.0 g', '0.7 g', '3.18%'],
  ['Trans fat', '0 g', '0 g', '0.0%'],
  ['Cholesterol', '18 mg', '6.5 mg', '**'],
  ['Sodium', '60 mg', '22 mg', '1.1%'],
  ['Probiotic (B. coagulans)', '2.77 billion CFU', '1 billion CFU', '**'],
]

export const nutritionNote =
  '%RDA calculated as per 2000 kcal diet for men at sedentary work as per ICMR-NIN 2020 Guidelines. ** %RDA value not established. Nutrient values may vary between batches.'

export const benefits = [
  { icon: 'bolt', title: 'Energy support', text: 'A protein-rich serve to keep you going through the day.' },
  { icon: 'muscle', title: 'Muscle recovery', text: '24 g protein per sachet for your post-workout nutrition.' },
  { icon: 'bowl', title: 'Daily nutrition', text: 'Multi-source proteins plus moringa, pumpkin seed and herbs.' },
  { icon: 'leaf', title: 'Gut friendly', text: 'With a probiotic — Bacillus coagulans, 1 billion CFU per serving.' },
]

export const benefitNote = 'May help support healthy blood sugar levels.'

export const howTo = [
  { icon: 'cup', title: 'Pour.', text: 'Empty 1 sachet (approx. 36 g) into 200 ml water or milk.' },
  { icon: 'bolt', title: 'Shake.', text: 'Shake well or use a blender to mix.' },
  { icon: 'sun', title: 'Enjoy.', text: 'Your thick & creamy protein shake is ready.' },
]

export const moments = [
  { icon: 'muscle', title: 'After workout', text: 'Supports your post-workout nutrition.' },
  { icon: 'sun', title: 'In the morning', text: 'A protein-rich start to your day.' },
  { icon: 'cup', title: 'As a healthy snack', text: 'A convenient and nourishing option anytime.' },
]

// FAQ groups, in the order they appear on the FAQs page.
export const faqCategories = [
  { id: 'product', label: 'Product information' },
  { id: 'nutrition', label: 'Ingredients & nutrition' },
  { id: 'usage', label: 'Usage & storage' },
  { id: 'flavours', label: 'Flavours & availability' },
  { id: 'orders', label: 'Orders & payments' },
  { id: 'delivery', label: 'Shipping & delivery' },
  { id: 'support', label: 'Returns & support' },
]

// Every answer repeats what is already on the label, the product data or the checkout
// page. The first five are the ones shown on the home page.
// Not answered yet, because the information has not been supplied (see pendingInfo in
// data/product.js): storage, shelf life, delivery times, and returns / refunds.
export const faqs = [
  { category: 'product', question: 'How many sachets are in a box?', answer: '28 sachets of 36 g each (1,008 g in total). Sachets are sold by the box, not individually.' },
  { category: 'usage', question: 'How do I make the shake?', answer: 'Empty 1 sachet (approx. 36 g) into 200 ml water or milk, then shake well or use a blender to mix.' },
  { category: 'nutrition', question: 'Is it vegetarian?', answer: 'Yes, it is 100% vegetarian. It contains milk (whey protein concentrate) and may contain traces of soy and nuts.' },
  { category: 'nutrition', question: 'Does it contain sugar?', answer: 'There is no added sugar and no artificial sweetener — it is sweetened with monk fruit. Each sachet has 1.3 g of total sugar from its ingredients.' },
  { category: 'delivery', question: 'What does delivery cost?', answer: 'Nothing when you pay online — delivery is free on every prepaid order. For cash on delivery there is a flat ₹100 charge per order.' },
  { category: 'product', question: 'Who can use it?', answer: 'It is made for men and women. Pregnant or lactating women, and anyone with a food allergy or a medical condition, should consult a healthcare professional before use.' },
  { category: 'product', question: 'Who makes VedikCare Protein Powder?', answer: 'It is marketed by Vedik Nutra (OPC) Pvt. Ltd., Surat (FSSAI Lic. No. 10726997001000) and manufactured by S. B. Biotech Herbals Pvt. Ltd., Navsari (FSSAI Lic. No. 10718015000161). Made in India.' },
  { category: 'nutrition', question: 'How much protein is in one sachet?', answer: '24 g of protein in every 36 g sachet, with 138 kcal. The full nutrition table, per 100 g and per serve, is on the product page.' },
  { category: 'nutrition', question: 'Where does the protein come from?', answer: 'Three sources: pea protein isolate, mung bean protein and whey protein concentrate.' },
  { category: 'nutrition', question: 'What else is in it?', answer: 'Moringa powder, pumpkin seed powder, fenugreek and vijaysar, sweetened with monk fruit, plus a probiotic — Bacillus coagulans (MTCC 5856), 1 billion CFU per serve.' },
  { category: 'nutrition', question: 'What allergens does it contain?', answer: 'It contains milk. It may contain traces of soy and nuts.' },
  { category: 'usage', question: 'When should I have it?', answer: 'After a workout, in the morning, or as a convenient snack. Don’t exceed the recommended daily usage.' },
  { category: 'usage', question: 'Can I take a sachet with me?', answer: 'Yes. Each 36 g serve is sealed in its own sachet, so you can carry one to the office, the gym or on a trip and mix it there.' },
  { category: 'flavours', question: 'Which flavours can I buy?', answer: 'Chocolate is in stock now. Coffee and vanilla are coming soon — you can ask to be told on WhatsApp when they arrive, from the Shop page.' },
  { category: 'flavours', question: 'Can I buy single sachets?', answer: 'No. VedikCare is sold as a box of 28 sachets; sachets are not sold individually.' },
  { category: 'orders', question: 'How do I place an order?', answer: 'Add the box to your cart, then fill in your delivery details at checkout and press “Send order on WhatsApp”. Your order opens as a ready-written WhatsApp message; send it, and we reply to confirm. No WhatsApp? You can send the same order by email.' },
  { category: 'orders', question: 'Do I pay on the website?', answer: 'No. No payment is taken on this website. We confirm your order on WhatsApp first, then send a UPI payment link — or you pay cash on delivery.' },
  { category: 'orders', question: 'Can I pay cash on delivery?', answer: 'Yes, where our courier collects cash. Choose “Cash on delivery” at checkout: a flat ₹100 charge is added to the order (not per box), and you pay the full amount to the courier when your order arrives.' },
  { category: 'orders', question: 'Will I get an invoice?', answer: 'Yes. Every order gets an invoice once it is confirmed (once the payment is received, or straight away for cash on delivery). We share it on WhatsApp, or by email if you prefer.' },
  { category: 'orders', question: 'How many boxes can I order at once?', answer: 'Up to 10 boxes in one order.' },
  { category: 'delivery', question: 'Where do you deliver?', answer: 'Within Gujarat for now. You can check your pincode on the product page; the courier confirms delivery when your order is placed.' },
  { category: 'delivery', question: 'How do I track my order?', answer: 'Message us on WhatsApp with your name and mobile number and we will share your order status. The Track my order link at the top of every page opens that chat for you.' },
  { category: 'support', question: 'How can I contact VedikCare?', answer: 'On WhatsApp from any page (the green chat button), or by email at contact@vedikcare.in. Our address is on the Contact page.' },
  { category: 'support', question: 'Something is wrong with my order. What should I do?', answer: 'Message us on WhatsApp or email contact@vedikcare.in with your name, mobile number and a photo of the problem, and we will help you.' },
]

// How ordering works, step by step — exactly what the cart and checkout pages do.
export const orderSteps = [
  { icon: 'bag', title: 'Choose your boxes', text: 'Pick how many boxes of 28 sachets you want and add them to your cart.' },
  { icon: 'pin', title: 'Add delivery details', text: 'At checkout, enter your name, mobile number and Gujarat address, and choose online payment or cash on delivery.' },
  { icon: 'phone', title: 'Send your order', text: 'Your order opens in WhatsApp as a ready-written message — just press send. No WhatsApp? Send it by email.' },
  { icon: 'check', title: 'We confirm, you pay', text: 'We reply to confirm, then send a UPI payment link, or you pay cash on delivery. Your invoice follows.' },
]

export const newFlavours = {
  eyebrow: 'New flavours',
  title: 'Coming soon.',
  items: [
    { name: 'Coffee flavour', image: '/assets/product/coffee-box-and-sachet-720.webp', alt: 'VedikCare Protein Powder, coffee flavour: a box of 28 serves and a single-serve sachet', text: 'The same 24 g protein per sachet, with no added sugar, artificial sweeteners or fillers — now in coffee. Out of stock right now; back soon.' },
    { name: 'Vanilla flavour', image: '/assets/product/vanilla-box-and-sachet-720.webp', alt: 'VedikCare Protein Powder, vanilla flavour: a box of 28 serves and a single-serve sachet', text: 'The same 24 g protein per sachet, with no added sugar, artificial sweeteners or fillers — now in vanilla. Out of stock right now; back soon.' },
  ],
}

// VedikCare next to a generic tub of protein powder. The tub column is worded as
// "often" / "check the label" on purpose: it describes the category, not a brand.
export const comparison = {
  eyebrow: 'Sachet vs tub',
  title: 'Why one sachet *beats the scoop.*',
  text: 'Most protein comes in a big tub with a scoop. Here is what changes when every serve is sealed for you.',
  labelHeading: 'What you compare',
  columns: ['VedikCare sachet', 'A typical protein tub'],
  rows: [
    { label: 'Serving size', ours: 'Exactly 36 g, every time', theirs: 'Scoop and guess' },
    { label: 'Added sugar', ours: '0 g', theirs: 'Often added — check the label' },
    { label: 'Sweetener', ours: 'Monk fruit, no artificial sweeteners', theirs: 'Often sucralose or similar' },
    { label: 'Fillers', ours: 'None', theirs: 'Varies' },
    { label: 'Freshness', ours: 'Each serve sealed until you open it', theirs: 'Tub opened every day' },
    { label: 'Carry to office, gym, travel', ours: 'Slips into any bag', theirs: 'Bulky tub or a loose box' },
    { label: 'Herbs & probiotic', ours: 'Moringa, vijaysar, fenugreek + 1B CFU', theirs: 'Rarely included' },
  ],
}

// Three principles for the About page, each backed by what is on the label.
export const manifesto = {
  eyebrow: 'What we stand by',
  statement: 'Protein should be *simple, honest* and easy to live with.',
  principles: [
    { title: 'Sweet, without the sugar.', text: 'Monk fruit instead of added sugar or artificial sweeteners — 0 g added sugar in every sachet.' },
    { title: 'Measured for you.', text: 'Exactly 36 g in each sealed sachet, so every shake has the same 24 g of protein. No scoop, no guesswork.' },
    { title: 'Rooted in Indian wellness.', text: 'Moringa, pumpkin seed, fenugreek and vijaysar alongside pea, mung bean and whey proteins, plus a probiotic.' },
  ],
}
