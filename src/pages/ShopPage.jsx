import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { CATEGORIES, SIZES, products } from '../data/products'

const SORTS = {
  featured: { label: 'Featured', fn: () => 0 },
  low: { label: 'Price: low to high', fn: (a, b) => a.price - b.price },
  high: { label: 'Price: high to low', fn: (a, b) => b.price - a.price },
  name: { label: 'Name A to Z', fn: (a, b) => a.name.localeCompare(b.name) },
}

export default function ShopPage() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'all'
  const [size, setSize] = useState(null)
  const [sort, setSort] = useState('featured')

  const setCategory = (id) => {
    const next = new URLSearchParams(params)
    if (id === 'all') next.delete('category')
    else next.set('category', id)
    setParams(next, { replace: true })
  }

  const list = useMemo(
    () =>
      products
        .filter((p) => category === 'all' || p.category === category)
        .filter((p) => !size || p.sizes.includes(size))
        .slice()
        .sort(SORTS[sort].fn),
    [category, size, sort]
  )
  const current = CATEGORIES.find((c) => c.id === category)

  return (
    <div className="page shop">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Shop</span>
      </nav>
      <header className="shop__head">
        <h1>
          {current ? current.name : <>All <em>pieces</em></>}
        </h1>
        <p>{current ? current.blurb : 'Everything on the rail right now. Small runs, printed to order.'}</p>
      </header>

      <div className="filters">
        <div className="chips" role="tablist" aria-label="Category">
          {[{ id: 'all', name: 'All' }, ...CATEGORIES].map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={category === c.id}
              className={`chip ${category === c.id ? 'is-active' : ''}`}
              onClick={() => setCategory(c.id)}
            >
              {c.name}
            </button>
          ))}
        </div>
        <div className="chips" aria-label="Filter by size">
          {SIZES.map((s) => (
            <button
              key={s}
              aria-pressed={size === s}
              className={`chip chip--size ${size === s ? 'is-active' : ''}`}
              onClick={() => setSize(size === s ? null : s)}
            >
              {s}
            </button>
          ))}
        </div>
        <span className="filters__count">
          {list.length} {list.length === 1 ? 'piece' : 'pieces'}
        </span>
        <label className="sort">
          <span className="sr-only">Sort</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {Object.entries(SORTS).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {list.length === 0 ? (
        <p className="empty">Nothing on the rail in that size. Try another one.</p>
      ) : (
        <div className="grid" key={`${category}-${size}-${sort}`}>
          {list.map((p, i) => (
            <div key={p.id} className="grid__item" style={{ '--i': i }}>
              <ProductCard product={p} index={i} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
