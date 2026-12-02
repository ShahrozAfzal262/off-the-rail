import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { priceFor } from '../data/products'

// Bag, bag drawer, "added" toast and the quick-view, shared by every page.
const StoreContext = createContext(null)
const BAG_KEY = 'off-the-rail-bag-v2'

function loadBag() {
  try {
    return JSON.parse(localStorage.getItem(BAG_KEY)) || []
  } catch {
    return []
  }
}

export function StoreProvider({ children }) {
  const [bag, setBag] = useState(loadBag)
  const [bagOpen, setBagOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [quickView, setQuickView] = useState(null) // { list, index, colorIdx }
  const toastTimer = useRef()

  useEffect(() => {
    localStorage.setItem(BAG_KEY, JSON.stringify(bag))
  }, [bag])

  const addToBag = useCallback((product, colorIdx, size, qty = 1) => {
    const color = product.colors[colorIdx]
    const key = `${product.id}-${color.key}-${size}`
    setBag((items) => {
      if (items.some((it) => it.key === key))
        return items.map((it) => (it.key === key ? { ...it, qty: it.qty + qty } : it))
      return [
        ...items,
        {
          key,
          id: product.id,
          colorIdx,
          name: product.name,
          price: priceFor(product, size),
          color: color.name,
          hex: color.hex,
          image: color.image,
          size,
          qty,
        },
      ]
    })
    setToast({ name: product.name, color: color.name, size })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 4500)
  }, [])

  const changeQty = (key, delta) =>
    setBag((items) =>
      items.map((it) => (it.key === key ? { ...it, qty: it.qty + delta } : it)).filter((it) => it.qty > 0)
    )
  const removeItem = (key) => setBag((items) => items.filter((it) => it.key !== key))

  const value = useMemo(
    () => ({
      bag,
      bagCount: bag.reduce((n, it) => n + it.qty, 0),
      bagOpen,
      openBag: () => {
        setQuickView(null)
        setBagOpen(true)
      },
      closeBag: () => setBagOpen(false),
      addToBag,
      changeQty,
      removeItem,
      toast,
      quickView,
      openQuickView: (list, index, colorIdx = 0) => setQuickView({ list, index, colorIdx }),
      moveQuickView: (dir) =>
        setQuickView((q) => q && { ...q, index: (q.index + dir + q.list.length) % q.list.length, colorIdx: 0 }),
      closeQuickView: () => setQuickView(null),
    }),
    [bag, bagOpen, toast, quickView, addToBag]
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useStore = () => useContext(StoreContext)
