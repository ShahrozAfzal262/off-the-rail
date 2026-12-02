import { SIZES } from '../data/products'

// Shows all four sizes; ones the product doesn't come in are crossed out.
// With `prices`, each size also shows what it costs.
export default function SizePicker({ available, active, onChange, compact = false, prices }) {
  return (
    <div className={`sizes ${compact ? 'sizes--compact' : ''}`} role="radiogroup" aria-label="Size">
      {SIZES.map((s) => {
        const inStock = available.includes(s)
        return (
          <button
            key={s}
            role="radio"
            aria-checked={active === s}
            disabled={!inStock}
            className={`size ${active === s ? 'is-active' : ''} ${prices ? 'size--priced' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              onChange(s)
            }}
            title={inStock ? `Size ${s}` : `Size ${s} sold out`}
          >
            {s}
            {prices && inStock && <small className="size__price">${prices[s]}</small>}
          </button>
        )
      })}
    </div>
  )
}
