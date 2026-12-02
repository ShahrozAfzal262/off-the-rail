import { useEffect } from 'react'
import GarmentImage from './GarmentImage'

export default function BagDrawer({ open, items, onClose, onChangeQty, onRemove }) {
  const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="drawer__scrim" onClick={onClose} />
      <aside className="drawer__panel" role="dialog" aria-label="Your bag">
        <div className="drawer__head">
          <h2>
            Your <em>bag</em>
          </h2>
          <button className="drawer__close" onClick={onClose} aria-label="Close bag">
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <div className="drawer__empty">
            <p>Your bag is empty.</p>
            <button className="link-btn" onClick={onClose}>
              Back to the rail
            </button>
          </div>
        ) : (
          <>
            <ul className="drawer__items">
              {items.map((it) => (
                <li key={it.key} className="bag-item">
                  <GarmentImage className="bag-item__img" image={it.image} tint={it.tint} blend={it.blend} />
                  <div className="bag-item__info">
                    <p className="bag-item__name">
                      <em>{it.name}</em>
                    </p>
                    <p className="bag-item__meta">
                      <span className="mini-dot" style={{ '--dot': it.hex }} />
                      {it.color} · {it.size}
                    </p>
                    <div className="qty">
                      <button onClick={() => onChangeQty(it.key, -1)} aria-label="Decrease quantity">
                        −
                      </button>
                      <span>{it.qty}</span>
                      <button onClick={() => onChangeQty(it.key, 1)} aria-label="Increase quantity">
                        +
                      </button>
                    </div>
                  </div>
                  <div className="bag-item__right">
                    <span>${it.price * it.qty}</span>
                    <button className="link-btn" onClick={() => onRemove(it.key)}>
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="drawer__foot">
              <div className="drawer__total">
                <span>Subtotal</span>
                <strong>${subtotal}</strong>
              </div>
              <button className="add-btn">Checkout</button>
              <p className="drawer__note">Shipping calculated at checkout.</p>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
