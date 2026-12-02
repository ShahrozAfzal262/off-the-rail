import { useCallback, useEffect, useRef, useState } from 'react'
import { railItems, priceFor } from './data/products'
import Header from './components/Header'
import Rail from './components/Rail'
import ProductModal from './components/ProductModal'
import BagDrawer from './components/BagDrawer'
import Toast from './components/Toast'
import Marquee from './components/Marquee'
import Outro from './components/Outro'

const BAG_KEY = 'off-the-rail-bag'
const railProducts = railItems.map((it) => it.product)

function loadBag() {
  try {
    return JSON.parse(localStorage.getItem(BAG_KEY)) || []
  } catch {
    return []
  }
}

export default function App() {
  const [openIndex, setOpenIndex] = useState(null)
  const [bag, setBag] = useState(loadBag)
  const [bagOpen, setBagOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef()

  useEffect(() => {
    localStorage.setItem(BAG_KEY, JSON.stringify(bag))
  }, [bag])

  const openProduct = (index) => setOpenIndex(index)

  const navigate = (dir) => {
    setOpenIndex((i) => (i + dir + railItems.length) % railItems.length)
  }

  const addToBag = useCallback((product, colorIdx, size) => {
    const color = product.colors[colorIdx]
    const key = `${product.id}-${color.name}-${size}`
    setBag((items) => {
      const existing = items.find((it) => it.key === key)
      if (existing) return items.map((it) => (it.key === key ? { ...it, qty: it.qty + 1 } : it))
      return [
        ...items,
        {
          key,
          name: product.name,
          price: priceFor(product, size),
          color: color.name,
          hex: color.hex,
          image: color.image,
          tint: color.tint,
          blend: color.blend,
          size,
          qty: 1,
        },
      ]
    })
    setToast({ name: product.name, color: color.name, size, image: color.image, tint: color.tint })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 4500)
  }, [])

  const changeQty = (key, delta) =>
    setBag((items) =>
      items
        .map((it) => (it.key === key ? { ...it, qty: it.qty + delta } : it))
        .filter((it) => it.qty > 0)
    )

  const removeItem = (key) => setBag((items) => items.filter((it) => it.key !== key))

  const bagCount = bag.reduce((n, it) => n + it.qty, 0)

  return (
    <div id="top" className={openIndex !== null ? 'is-blurred' : ''}>
      {/* the store fills exactly one screen, like the reference */}
      <div className="store">
        <Header bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />
        <main>
          <Rail items={railItems} onOpen={openProduct} />
        </main>
        <Marquee />
      </div>
      <Outro items={railItems} />

      {openIndex !== null && (
        <ProductModal
          products={railProducts}
          index={openIndex}
          initialColor={railItems[openIndex].colorIdx}
          onClose={() => setOpenIndex(null)}
          onNavigate={navigate}
          onAdd={addToBag}
        />
      )}

      <BagDrawer
        open={bagOpen}
        items={bag}
        onClose={() => setBagOpen(false)}
        onChangeQty={changeQty}
        onRemove={removeItem}
      />
      <Toast
        toast={toast}
        onViewBag={() => {
          setOpenIndex(null)
          setBagOpen(true)
        }}
      />
    </div>
  )
}
