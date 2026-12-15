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
  { icon: 'lock', title: 'Secure payment', text: 'UPI, cards and netbanking via Razorpay.' },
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
  title: 'Skip the scoop.',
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

export const ingredients = [
  { image: ingredientImage('pea'), name: 'Pea Protein Isolate', text: 'A high-quality plant protein source.' },
  { image: ingredientImage('mung'), name: 'Mung Bean Protein', text: 'A natural & light protein for daily nutrition.' },
  { image: ingredientImage('whey'), name: 'Whey Protein Concentrate', text: 'A complete protein with essential amino acids.' },
  { image: ingredientImage('moringa'), name: 'Moringa Powder', text: 'A nutrient-rich superfood.' },
  { image: ingredientImage('monk'), name: 'Monk Fruit', text: 'A plant-based, zero-calorie natural sweetener.' },
  { image: ingredientImage('pumpkin'), name: 'Pumpkin Seed Powder', text: 'A natural source of protein and nutrients.' },
  { image: ingredientImage('fenugreek'), name: 'Fenugreek', text: 'A valued traditional herb in Indian wellness routines.' },
  { image: ingredientImage('vijaysar'), name: 'Vijaysar', text: 'A valued traditional herb in Indian wellness routines.' },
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

export const ordering = [
  { icon: 'lock', title: 'Secure checkout', text: 'Pay online with UPI, cards or netbanking through Razorpay and delivery is free. Or pay cash on delivery for ₹100 extra per order.' },
  { icon: 'mail', title: 'Invoice by email', text: 'Every order comes with an invoice, emailed to you as soon as your payment goes through.' },
  { icon: 'truck', title: 'Order updates', text: 'Every order gets a confirmation email with a link to follow its status and download the invoice.' },
]

export const faqs = [
  { question: 'How many sachets are in a box?', answer: '28 sachets of 36 g each (1,008 g in total). Sachets are sold by the box, not individually.' },
  { question: 'How do I make the shake?', answer: 'Empty 1 sachet (approx. 36 g) into 200 ml water or milk, then shake well or use a blender to mix.' },
  { question: 'When should I have it?', answer: 'After a workout, in the morning, or as a convenient snack. Don’t exceed the recommended daily usage.' },
  { question: 'Is it vegetarian?', answer: 'Yes, it is 100% vegetarian. It contains milk (whey protein concentrate) and may contain traces of soy and nuts.' },
  { question: 'Does it contain sugar?', answer: 'There is no added sugar and no artificial sweetener — it is sweetened with monk fruit. Each sachet has 1.3 g of total sugar from its ingredients.' },
  { question: 'Who can use it?', answer: 'It is made for men and women. Pregnant or lactating women, and anyone with a food allergy or a medical condition, should consult a healthcare professional before use.' },
  { question: 'What does delivery cost?', answer: 'Nothing when you pay online — delivery is free on every prepaid order. For cash on delivery there is a flat ₹100 charge per order.' },
  { question: 'Can I pay cash on delivery?', answer: 'Yes, where our courier collects cash. Choose “Cash on delivery” at checkout: a flat ₹100 charge is added to the order (not per box), and you pay the full amount to the courier when your order arrives.' },
  { question: 'Will I get an invoice?', answer: 'Yes. Every order gets an invoice by email once it is confirmed (once the payment goes through, or straight away for cash on delivery).' },
  { question: 'How do I track my order?', answer: 'Use the link in your confirmation email, or write to us with your order number and email or mobile number.' },
]

export const newFlavours = {
  eyebrow: 'New flavours',
  title: 'Coming soon.',
  items: [
    { name: 'Coffee flavour', image: '/assets/product/coffee-box-and-sachet-720.webp', alt: 'VedikCare Protein Powder, coffee flavour: a box of 28 serves and a single-serve sachet', text: 'The same 24 g protein per sachet, with no added sugar, artificial sweeteners or fillers — now in coffee. Out of stock right now; back soon.' },
    { name: 'Vanilla flavour', image: '/assets/product/vanilla-box-and-sachet-720.webp', alt: 'VedikCare Protein Powder, vanilla flavour: a box of 28 serves and a single-serve sachet', text: 'The same 24 g protein per sachet, with no added sugar, artificial sweeteners or fillers — now in vanilla. Out of stock right now; back soon.' },
  ],
}
