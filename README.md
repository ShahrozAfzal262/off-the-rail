# Off the Rail

An animated one-page clothing store built with React and Vite.

- Tees hang side-on along a rail and turn to face you on hover.
- Click a piece to open it: pick a colour (3+ per tee) and a size (S / M / L / XL, each with its own price), then add it to the bag.
- Bag drawer with quantities and subtotal, saved in the browser.
- Animated end card: "Off the Rail – Save this for your next build".

## Run it

```bash
npm install
npm run dev
```

Build for production with `npm run build`.

## Where things live

- `src/data/products.js` – products, colours, per-size prices, and the order on the rail
- `src/components/` – Header, Rail, Garment, ProductModal, BagDrawer, Toast, Marquee, Outro
- `src/index.css` – all styles and animations
- `public/images/garments/` – garment photos (background removed)

## Photo credits

Garment photos are from [Unsplash](https://unsplash.com) (Unsplash License), with backgrounds removed.
