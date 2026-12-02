import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

const FREE_SHIPPING = 60

export default function BagDrawer() {
  const { bag, bagOpen: open, closeBag: onClose, changeQty, removeItem } = useStore()
  const subtotal = bag.reduce((sum, it) => sum + it.price * it.qty, 0)
  const toFree = Math.max(0, FREE_SHIPPING - subtotal)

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

        {bag.length === 0 ? (
          <div className="drawer__empty">
            <p>Your bag is empty.</p>
            <Link className="pill-link" to="/shop" onClick={onClose}>
              Shop the rail
            </Link>
          </div>
        ) : (
          <>
            <div className="drawer__ship">
              {toFree > 0 ? (
                <>
                  Add <strong>${toFree}</strong> more for free delivery
                </>
              ) : (
                <>You&rsquo;ve got free delivery</>
              )}
              <span className="drawer__bar">
                <span style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING) * 100)}%` }} />
              </span>
            </div>
            <ul className="drawer__items">
              {bag.map((it) => (
                <li key={it.key} className="bag-item">
                  <Link to={`/product/${it.id}?color=${it.colorIdx}`} onClick={onClose} className="bag-item__img">
                    <img src={it.image} alt="" />
                  </Link>
                  <div className="bag-item__info">
                    <Link to={`/product/${it.id}?color=${it.colorIdx}`} onClick={onClose} className="bag-item__name">
                      {it.name}
                    </Link>
                    <p className="bag-item__meta">
                      <span className="mini-dot" style={{ '--dot': it.hex }} />
                      {it.color} · {it.size}
                    </p>
                    <div className="qty">
                      <button onClick={() => changeQty(it.key, -1)} aria-label="Decrease quantity">
                        −
                      </button>
                      <span>{it.qty}</span>
                      <button onClick={() => changeQty(it.key, 1)} aria-label="Increase quantity">
                        +
                      </button>
                    </div>
                  </div>
                  <div className="bag-item__right">
                    <span>${it.price * it.qty}</span>
                    <button className="link-btn" onClick={() => removeItem(it.key)}>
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
              <button className="add-btn is-ready">Checkout</button>
              <p className="drawer__note">Taxes and delivery calculated at checkout.</p>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
