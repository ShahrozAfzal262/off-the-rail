// Garments are real photos with the background removed (public/images/garments).
// A colour either has its own photo, or a `tint` laid over the photo so the
// real folds and shading stay. `blend` says how the tint mixes in:
//   multiply (default) for white tees, screen to lift a black tee into a
//   colour, color to swap the hue of a coloured tee and keep its light.
const img = (name) => `/images/garments/${name}.webp`

export const SIZES = ['S', 'M', 'L', 'XL']

export const products = [
  {
    id: 'studio-tee',
    name: 'Studio Tee',
    category: 'Tees',
    prices: { S: 28, M: 33, L: 38, XL: 45 },
    description: 'Our cleanest blank. Mid-weight cotton, straight hem, no branding at all.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk', hex: '#f4f3ef', image: img('studio-tee') },
      { name: 'Crimson', hex: '#b3263a', image: img('studio-tee'), tint: '#c22a40' },
      { name: 'Mustard', hex: '#d9a62e', image: img('studio-tee'), tint: '#e0ab2f' },
      { name: 'Forest', hex: '#2f5d45', image: img('studio-tee'), tint: '#356a4e' },
      { name: 'Navy', hex: '#24315f', image: img('studio-tee'), tint: '#2b3a70' },
    ],
  },
  {
    id: 'heather-tee',
    name: 'Heather Tee',
    category: 'Tees',
    prices: { S: 33, M: 51, L: 63, XL: 89 },
    description: 'Marled slub cotton with rolled sleeves and a tiny woven label.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Heather Blue', hex: '#8fa6c2', image: img('heather-tee') },
      { name: 'Heather Rose', hex: '#c99aa3', image: img('heather-tee'), tint: '#d08a98', blend: 'color' },
      { name: 'Heather Sage', hex: '#9fb39a', image: img('heather-tee'), tint: '#8fb486', blend: 'color' },
    ],
  },
  {
    id: 'petal-tee',
    name: 'Petal Print Tee',
    category: 'Tees',
    prices: { S: 37, M: 42, L: 49, XL: 58 },
    description: 'All-over petal print on a washed coral base. Relaxed and drapey.',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Coral', hex: '#e8756b', image: img('petal-tee') },
      { name: 'Lilac', hex: '#a993d6', image: img('petal-tee'), tint: '#9b7fe0', blend: 'color' },
      { name: 'Mint', hex: '#7cc7a6', image: img('petal-tee'), tint: '#5fcf9c', blend: 'color' },
    ],
  },
  {
    id: 'everyday-tee',
    name: 'Everyday Tee',
    category: 'Tees',
    prices: { S: 29, M: 34, L: 39, XL: 46 },
    description: 'Heavyweight cotton with a clean crew neck. The one you reach for first.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk', hex: '#f4f3ef', image: img('everyday-tee') },
      { name: 'Burgundy', hex: '#7b2230', image: img('everyday-tee'), tint: '#8a2433' },
      { name: 'Sky', hex: '#8fb8e6', image: img('everyday-tee'), tint: '#8fb8e6' },
      { name: 'Olive', hex: '#6a6a36', image: img('everyday-tee'), tint: '#76763c' },
      { name: 'Slate', hex: '#4d5361', image: img('everyday-tee'), tint: '#565d6c' },
    ],
  },
  {
    id: 'logo-tee',
    name: 'Seal Tee',
    category: 'Tees',
    prices: { S: 30, M: 34, L: 41, XL: 49 },
    description: 'Boxy fit with a small circular seal printed on the chest.',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Ink', hex: '#151515', image: img('logo-tee-ink') },
      { name: 'Navy', hex: '#1f2d5c', image: img('logo-tee-ink'), tint: '#1f2f66', blend: 'screen' },
      { name: 'Forest', hex: '#1f4a35', image: img('logo-tee-ink'), tint: '#1d4a33', blend: 'screen' },
    ],
  },
  {
    id: 'script-crew',
    name: 'Script Crew',
    category: 'Tees',
    prices: { S: 36, M: 42, L: 48, XL: 55 },
    description: 'Spaced-out lettering across the chest on a soft, pre-washed tee.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Ink', hex: '#151515', image: img('script-crew-ink') },
      { name: 'Charcoal', hex: '#3d4048', image: img('script-crew-ink'), tint: '#3a3d45', blend: 'screen' },
      { name: 'Wine', hex: '#5a1f2c', image: img('script-crew-ink'), tint: '#5c1a2a', blend: 'screen' },
    ],
  },
  {
    id: 'lucky-cat-tee',
    name: 'Lucky Cat Tee',
    category: 'Tees',
    prices: { S: 39, M: 45, L: 52, XL: 60 },
    description: 'Bold two-colour screen print on a sand-coloured mid-weight tee.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Sand', hex: '#ddd2c0', image: img('lucky-cat-tee') },
      { name: 'Peach', hex: '#efc2a6', image: img('lucky-cat-tee'), tint: '#f0b48c', blend: 'color' },
      { name: 'Seafoam', hex: '#b9dccf', image: img('lucky-cat-tee'), tint: '#9fdcc6', blend: 'color' },
    ],
  },
]

// Every size has its own price. `price` is the lowest one the product
// actually comes in, shown as "from $x" until a size is picked.
export const priceFor = (product, size) => product.prices[size]
for (const p of products) p.price = Math.min(...p.sizes.map((sz) => p.prices[sz]))

// What hangs on the rail, in order: a product plus which colour it shows.
// Only tees here; colour variants get their own hanger, like a real rail.
export const railItems = [
  ['script-crew', 0],
  ['studio-tee', 0],
  ['heather-tee', 0],
  ['studio-tee', 1],
  ['logo-tee', 0],
  ['petal-tee', 0],
  ['lucky-cat-tee', 0],
  ['studio-tee', 2],
  ['everyday-tee', 2],
  ['studio-tee', 3],
  ['everyday-tee', 3],
].map(([id, colorIdx]) => ({ product: products.find((p) => p.id === id), colorIdx }))
