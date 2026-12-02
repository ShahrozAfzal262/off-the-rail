// Every colourway is its own photo in public/images/garments, named
// <product id>-<colour key>.webp: the real garment, background removed,
// hanging on its wooden hanger.
const img = (id, key) => `/images/garments/${id}-${key}.webp`
const c = (id, key, name, hex) => ({ key, name, hex, image: img(id, key) })

export const SIZES = ['S', 'M', 'L', 'XL']

export const CATEGORIES = [
  { id: 'graphic', name: 'Graphic tees', blurb: 'Screen-printed artwork, one colour, soft hand.' },
  { id: 'essentials', name: 'Essentials', blurb: 'Plain, heavy, made to be worn every day.' },
  { id: 'long-sleeve', name: 'Long sleeves', blurb: 'For the first cold morning.' },
]

const FABRIC = {
  W1: 'Mid-weight 200 gsm combed cotton. Regular fit, true to size.',
  B1: 'Heavyweight 240 gsm cotton. Boxy fit with a dropped shoulder.',
  H1: 'Marled slub cotton, 180 gsm. Relaxed fit with rolled sleeves.',
  L1: 'Heavyweight 240 gsm cotton with ribbed cuffs. Regular fit.',
  LC: 'Mid-weight 200 gsm cotton. Regular fit, true to size.',
}

export const products = [
  {
    id: 'rail-script-tee',
    name: 'Rail Script Tee',
    category: 'graphic',
    badge: 'New',
    description: 'Our name in a flowing hand-drawn script, screen-printed across the chest in deep navy ink.',
    fabric: FABRIC.W1,
    sizes: ['S', 'M', 'L', 'XL'],
    prices: { S: 34, M: 38, L: 42, XL: 48 },
    colors: [
      c('rail-script-tee', 'chalk', 'Chalk', '#f3f2ee'),
      c('rail-script-tee', 'sand', 'Sand', '#d8c7a6'),
      c('rail-script-tee', 'sky', 'Sky', '#a9c5e4'),
    ],
  },
  {
    id: 'zero-five-tee',
    name: 'Zero Five Tee',
    category: 'graphic',
    badge: 'Bestseller',
    description: 'A varsity-style 05 with an outlined edge, printed in cream on heavyweight cotton.',
    fabric: FABRIC.B1,
    sizes: ['S', 'M', 'L', 'XL'],
    prices: { S: 39, M: 44, L: 49, XL: 56 },
    colors: [
      c('zero-five-tee', 'ink', 'Ink', '#141414'),
      c('zero-five-tee', 'navy', 'Navy', '#24315f'),
      c('zero-five-tee', 'burgundy', 'Burgundy', '#5c1e2c'),
    ],
  },
  {
    id: 'sun-club-tee',
    name: 'Sun Club Tee',
    category: 'graphic',
    badge: 'New',
    description: 'A setting sun over the water and an arched SUN CLUB, printed in warm rust.',
    fabric: FABRIC.W1,
    sizes: ['S', 'M', 'L', 'XL'],
    prices: { S: 36, M: 40, L: 45, XL: 52 },
    colors: [
      c('sun-club-tee', 'sand', 'Sand', '#dccbaa'),
      c('sun-club-tee', 'chalk', 'Chalk', '#f3f2ee'),
      c('sun-club-tee', 'peach', 'Peach', '#efc3a3'),
    ],
  },
  {
    id: 'heather-tee',
    name: 'Heather Tee',
    category: 'essentials',
    description: 'Marled slub cotton with rolled sleeves and a tiny woven label at the neck.',
    fabric: FABRIC.H1,
    sizes: ['S', 'M', 'L'],
    prices: { S: 33, M: 51, L: 63, XL: 89 },
    colors: [
      c('heather-tee', 'heather-blue', 'Heather Blue', '#8fa6c2'),
      c('heather-tee', 'heather-grey', 'Heather Grey', '#a5a8ad'),
      c('heather-tee', 'heather-rose', 'Heather Rose', '#c99aa5'),
    ],
  },
  {
    id: 'low-tide-tee',
    name: 'Low Tide Tee',
    category: 'graphic',
    description: 'Rolling waves inside a circle, LOW TIDE underneath. Printed in ocean blue.',
    fabric: FABRIC.W1,
    sizes: ['S', 'M', 'L', 'XL'],
    prices: { S: 36, M: 40, L: 45, XL: 52 },
    colors: [
      c('low-tide-tee', 'chalk', 'Chalk', '#f3f2ee'),
      c('low-tide-tee', 'sky', 'Sky', '#b3cde8'),
      c('low-tide-tee', 'sage', 'Sage', '#b2c2a6'),
    ],
  },
  {
    id: 'studio-tee',
    name: 'Studio Tee',
    category: 'essentials',
    badge: 'Bestseller',
    description: 'Our cleanest blank. Mid-weight cotton, straight hem, no branding anywhere.',
    fabric: FABRIC.W1,
    sizes: ['S', 'M', 'L', 'XL'],
    prices: { S: 28, M: 33, L: 38, XL: 45 },
    colors: [
      c('studio-tee', 'chalk', 'Chalk', '#f3f2ee'),
      c('studio-tee', 'sand', 'Sand', '#d8c7a6'),
      c('studio-tee', 'sky', 'Sky', '#a9c5e4'),
      c('studio-tee', 'sage', 'Sage', '#a9ba9d'),
      c('studio-tee', 'crimson', 'Crimson', '#b12b3d'),
      c('studio-tee', 'navy', 'Navy', '#2b3864'),
    ],
  },
  {
    id: 'seal-tee',
    name: 'Seal Tee',
    category: 'graphic',
    description: 'A small round seal with a hanger at its centre, printed on the left chest.',
    fabric: FABRIC.B1,
    sizes: ['M', 'L', 'XL'],
    prices: { S: 30, M: 34, L: 41, XL: 49 },
    colors: [
      c('seal-tee', 'ink', 'Ink', '#141414'),
      c('seal-tee', 'forest', 'Forest', '#244e3a'),
      c('seal-tee', 'charcoal', 'Charcoal', '#4c5059'),
    ],
  },
  {
    id: 'lucky-cat-tee',
    name: 'Lucky Cat Tee',
    category: 'graphic',
    description: 'Bold two-colour screen print of a waving lucky cat. The print stays blue on every colour.',
    fabric: FABRIC.LC,
    sizes: ['S', 'M', 'L', 'XL'],
    prices: { S: 39, M: 45, L: 52, XL: 60 },
    colors: [
      c('lucky-cat-tee', 'sand', 'Sand', '#ddd2c0'),
      c('lucky-cat-tee', 'peach', 'Peach', '#efc0a0'),
      c('lucky-cat-tee', 'seafoam', 'Seafoam', '#a8dcc8'),
    ],
  },
  {
    id: 'heavyweight-tee',
    name: 'Heavyweight Tee',
    category: 'essentials',
    description: 'Thick, boxy and built to last. The plain tee that keeps its shape for years.',
    fabric: FABRIC.B1,
    sizes: ['S', 'M', 'L', 'XL'],
    prices: { S: 35, M: 39, L: 44, XL: 50 },
    colors: [
      c('heavyweight-tee', 'ink', 'Ink', '#141414'),
      c('heavyweight-tee', 'navy', 'Navy', '#24315f'),
      c('heavyweight-tee', 'forest', 'Forest', '#244e3a'),
    ],
  },
  {
    id: 'rail-long-sleeve',
    name: 'Rail Long Sleeve',
    category: 'long-sleeve',
    badge: 'New',
    description: 'Heavyweight long sleeve with a small OFF THE RAIL wordmark across the chest.',
    fabric: FABRIC.L1,
    sizes: ['S', 'M', 'L', 'XL'],
    prices: { S: 48, M: 54, L: 59, XL: 66 },
    colors: [
      c('rail-long-sleeve', 'ink', 'Ink', '#141414'),
      c('rail-long-sleeve', 'charcoal', 'Charcoal', '#4c5059'),
      c('rail-long-sleeve', 'navy', 'Navy', '#24315f'),
    ],
  },
]

// Every size has its own price. `price` is the lowest one the product
// actually comes in, shown as "from $x" until a size is picked.
export const priceFor = (product, size) => product.prices[size]
for (const p of products) p.price = Math.min(...p.sizes.map((sz) => p.prices[sz]))

export const getProduct = (id) => products.find((p) => p.id === id)
export const categoryName = (id) => CATEGORIES.find((c) => c.id === id)?.name ?? ''

// What hangs on the rail in the hero, in order: a product and the colour it shows.
export const railItems = [
  ['studio-tee', 0],
  ['zero-five-tee', 0],
  ['sun-club-tee', 0],
  ['heather-tee', 0],
  ['rail-script-tee', 0],
  ['seal-tee', 1],
  ['low-tide-tee', 1],
  ['lucky-cat-tee', 0],
  ['heavyweight-tee', 2],
  ['studio-tee', 4],
  ['rail-long-sleeve', 0],
].map(([id, colorIdx]) => ({ product: getProduct(id), colorIdx }))
