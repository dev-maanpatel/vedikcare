// Guides written only from facts printed on the pack and listed on the product page.
export const blogs = [
  {
    slug: 'how-to-make-a-vedikcare-protein-shake',
    category: 'How to',
    title: 'How to make a VedikCare protein shake',
    excerpt: 'One sachet, 200 ml of water or milk and a good shake. Here is the whole routine, step by step.',
    image: '/assets/blog/how-to-shake.webp',
    imageAlt: 'An opened VedikCare chocolate sachet next to three glasses: milk, the powder mixing in, and the finished shake',
    sections: [
      {
        heading: 'What you need',
        paragraphs: ['One VedikCare sachet (approx. 36 g) and 200 ml of water or milk. That is all — every sachet is pre-measured, so there is no scoop and no guesswork.'],
      },
      {
        heading: 'Three steps',
        list: [
          'Pour: empty 1 sachet (approx. 36 g) into 200 ml water or milk.',
          'Shake: shake well or use a blender to mix.',
          'Enjoy: your thick & creamy protein shake is ready.',
        ],
      },
      {
        heading: 'When to have it',
        list: [
          'After a workout — it supports your post-workout nutrition.',
          'In the morning — a protein-rich start to your day.',
          'As a snack — a convenient and nourishing option anytime.',
        ],
      },
      {
        heading: 'Good to know',
        paragraphs: [
          'Do not exceed the recommended daily usage. Pregnant or lactating women, and anyone with a food allergy or a medical condition, should consult a healthcare professional before use.',
        ],
      },
    ],
  },
  {
    slug: 'whats-inside-a-vedikcare-sachet',
    category: 'Ingredients',
    title: 'What’s inside a VedikCare sachet',
    excerpt: 'Three protein sources, four botanicals, monk fruit and a probiotic. A walk through the ingredient list.',
    image: '/assets/blog/whats-inside.webp',
    imageAlt: 'A VedikCare sachet surrounded by its ingredients: pea, mung bean, whey, moringa, pumpkin seed, fenugreek, vijaysar and monk fruit',
    sections: [
      {
        heading: 'Three protein sources',
        list: [
          'Pea protein isolate — a high-quality plant protein source.',
          'Mung bean protein — a natural & light protein for daily nutrition.',
          'Whey protein concentrate — a complete protein with essential amino acids.',
        ],
        paragraphs: ['Together they give 24 g of protein in every 36 g sachet.'],
      },
      {
        heading: 'Traditional botanicals',
        list: [
          'Moringa powder — a nutrient-rich superfood.',
          'Pumpkin seed powder — a natural source of protein and nutrients.',
          'Fenugreek and vijaysar — herbs valued in traditional Indian wellness routines.',
        ],
      },
      {
        heading: 'Sweetened with monk fruit',
        paragraphs: ['There is no added sugar and no artificial sweetener. Monk fruit is a plant-based, zero-calorie natural sweetener. Each sachet has 1.3 g of total sugar, which comes from the ingredients.'],
      },
      {
        heading: 'A probiotic in every serve',
        paragraphs: ['Each sachet carries Bacillus coagulans (MTCC 5856), 1 billion CFU per serving.'],
      },
      {
        heading: 'Allergens',
        paragraphs: ['Contains milk. May contain traces of soy & nuts.'],
      },
    ],
  },
  {
    slug: 'why-single-serve-protein-sachets',
    category: 'Lifestyle',
    title: 'Why we pack protein in single-serve sachets',
    excerpt: 'No scoop, no spills, no guesswork. What a sealed 36 g sachet changes about your daily protein.',
    image: '/assets/blog/box-and-sachet.webp',
    imageAlt: 'A VedikCare box of 28 chocolate protein sachets with a single sachet beside it',
    sections: [
      {
        heading: 'Skip the scoop',
        paragraphs: ['Inside every box are 28 individually packed sachets. Tear one open, mix it with water or milk, and you are ready to enjoy it.'],
      },
      {
        heading: 'What a sachet changes',
        list: [
          'No measuring hassle — a pre-measured 36 g serving in every sachet.',
          'Easy to carry — slip one in your bag for travel, office or the gym.',
          'Hygienically packed — individually sealed to keep every serve fresh and clean.',
          'Portion control — the right amount, every time: 24 g protein per sachet.',
          'Quick & easy — just mix, shake and enjoy.',
        ],
      },
      {
        heading: 'One box, four weeks of sachets',
        paragraphs: ['A box holds 28 sachets of 36 g each — 1,008 g in total. Sachets are sold by the box, not individually.'],
      },
    ],
  },
]

export const findBlog = (slug) => blogs.find((post) => post.slug === slug)

// A rough reading time from the words in a post.
export const readingTime = (post) => {
  const words = post.sections
    .flatMap((section) => [section.heading, ...(section.paragraphs ?? []), ...(section.list ?? [])])
    .join(' ')
    .split(/\s+/).length
  return Math.max(1, Math.round(words / 200))
}
