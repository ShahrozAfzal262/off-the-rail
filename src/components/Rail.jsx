import { useEffect, useRef, useState } from 'react'
import Garment from './Garment'
import { useStore } from '../context/StoreContext'

// The hero: one rail, every piece hanging side-on. Nothing faces you until
// you point at a piece; then it turns round and the caption follows it.
export default function Rail({ items }) {
  const { openQuickView } = useStore()
  const onOpen = (i) => openQuickView(items, i, items[i].colorIdx)
  const [active, setActive] = useState(null)
  const wrapRef = useRef(null)
  const current = active === null ? null : items[active]
  const color = current?.product.colors[current.colorIdx]

  // On narrow screens the rail scrolls sideways: keep the active piece in view.
  // Waits for the slot to finish widening so the position is right.
  useEffect(() => {
    const wrap = wrapRef.current
    if (active === null || !wrap || wrap.scrollWidth <= wrap.clientWidth) return
    const t = setTimeout(() => {
      const li = wrap.querySelectorAll('.garment')[active]
      if (!li) return
      wrap.scrollTo({ left: li.offsetLeft - (wrap.clientWidth - li.offsetWidth) / 2, behavior: 'smooth' })
    }, 450)
    return () => clearTimeout(t)
  }, [active])

  return (
    <section className="hero" id="rail">
      <div className="rail-wrap" ref={wrapRef}>
        <div className="rail-track">
          <div className="rail-bar" aria-hidden="true" />
          <ul className="rail">
            {items.map((it, i) => (
              <Garment
                key={`${it.product.id}-${it.colorIdx}`}
                product={it.product}
                colorIdx={it.colorIdx}
                index={i}
                isActive={i === active}
                onOpen={onOpen}
                onActivate={setActive}
              />
            ))}
          </ul>
        </div>
      </div>

      <div className="caption" aria-live="polite">
        {current ? (
          <div key={active} className="caption__inner">
            <h1>
              <em>{current.product.name}</em>
            </h1>
            <p>
              from ${current.product.price}
              <span className="caption__sep" />
              {current.product.colors.map((c, i) => (
                <span
                  key={c.name}
                  className={`mini-dot ${i === current.colorIdx ? 'is-on' : ''}`}
                  style={{ '--dot': c.hex }}
                />
              ))}
              <span className="caption__sep" />
              {color.name}
            </p>
          </div>
        ) : (
          <div className="caption__inner">
            <h1>
              <em>This week&rsquo;s rail</em>
            </h1>
            <p>{items.length} pieces on the rail this week</p>
          </div>
        )}

        <button className="pill-link" onClick={() => onOpen(active ?? 0)}>
          {current ? 'Try it on' : 'See availability'}
        </button>
      </div>
    </section>
  )
}
