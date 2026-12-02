import { useEffect, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import GarmentImage from '../components/GarmentImage'
import ColorDots from '../components/ColorDots'
import SizePicker from '../components/SizePicker'
import ProductCard from '../components/ProductCard'
import { categoryName, getProduct, priceFor, products } from '../data/products'
import { useStore } from '../context/StoreContext'

function Accordion({ title, children, open = false }) {
  return (
    <details className="acc" open={open}>
      <summary>{title}</summary>
      <div className="acc__body">{children}</div>
    </details>
  )
}

function ProductView({ product, initialColor }) {
  const { addToBag } = useStore()
  const [colorIdx, setColorIdx] = useState(initialColor)
  const [size, setSize] = useState(null)
  const [qty, setQty] = useState(1)
  const [shake, setShake] = useState(false)
  const color = product.colors[colorIdx]
  const tugRef = useRef(null)
  // Spring physics for the tug: the shirt eases after the mouse, and when
  // let go it swings back and settles like something really hanging.
  // x, y: tug (-0.5..0.5); h: how "held" it is (0..1, lifts it off the wall)
  const spring = useRef({ x: 0, y: 0, h: 0, vx: 0, vy: 0, vh: 0, tx: 0, ty: 0, th: 0, raf: 0 })

  const run = () => {
    const s = spring.current
    if (s.raf) return
    const step = () => {
      const k = s.th ? 0.055 : 0.035 // follow gently, swing back softer
      const damp = s.th ? 0.8 : 0.9 // let go: less friction, so it sways
      s.vx = (s.vx + (s.tx - s.x) * k) * damp
      s.vy = (s.vy + (s.ty - s.y) * k) * damp
      s.vh = (s.vh + (s.th - s.h) * 0.06) * 0.78
      s.x += s.vx
      s.y += s.vy
      s.h += s.vh
      const el = tugRef.current
      if (el) {
        el.style.setProperty('--tx', s.x.toFixed(4))
        el.style.setProperty('--ty', s.y.toFixed(4))
        el.style.setProperty('--h', Math.max(0, s.h).toFixed(4))
      }
      const moving =
        Math.abs(s.vx) + Math.abs(s.vy) + Math.abs(s.vh) > 0.0002 ||
        Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y) + Math.abs(s.th - s.h) > 0.001
      s.raf = moving ? requestAnimationFrame(step) : 0
    }
    s.raf = requestAnimationFrame(step)
  }
  useEffect(() => () => cancelAnimationFrame(spring.current.raf), [])

  // Mouse position on the stage, -0.5..0.5 each way, is the spring's target
  const tug = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const s = spring.current
    s.tx = (e.clientX - r.left) / r.width - 0.5
    s.ty = (e.clientY - r.top) / r.height - 0.5
    s.th = 1
    run()
  }
  const release = () => {
    const s = spring.current
    s.tx = 0
    s.ty = 0
    s.th = 0
    run()
  }

  const add = () => {
    if (!size) {
      setShake(true)
      setTimeout(() => setShake(false), 500)
      return
    }
    addToBag(product, colorIdx, size, qty)
  }

  const related = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => (b.category === product.category) - (a.category === product.category))
    .slice(0, 4)

  return (
    <>
      <div className="pdp">
        <div className="pdp__gallery">
          <div className="pdp__stage">
            <span className="pdp__rail" aria-hidden="true" />
            {product.badge && <span className="card__badge">{product.badge}</span>}
            <div className="pdp__swing" key={product.id}>
              {/* follows the mouse: the shirt gets tugged and turned on its hook */}
              <div className="pdp__tug" ref={tugRef}>
                {product.colors.map((c, i) => (
                  <GarmentImage
                    key={c.key}
                    image={c.image}
                    loading="eager"
                    alt={i === colorIdx ? `${product.name} in ${c.name}` : ''}
                    className={`pdp__img ${i === colorIdx ? 'is-active' : ''}`}
                    style={i === colorIdx ? { viewTransitionName: 'garment' } : undefined}
                  />
                ))}
              </div>
            </div>
            {/* the hover area covers the whole stage */}
            <div className="pdp__hit" onPointerMove={tug} onPointerLeave={release} aria-hidden="true" />
          </div>
          {/* every colourway as a thumbnail */}
          <div className="pdp__thumbs" role="radiogroup" aria-label="Colour">
            {product.colors.map((c, i) => (
              <button
                key={c.key}
                role="radio"
                aria-checked={i === colorIdx}
                aria-label={c.name}
                className={`pdp__thumb ${i === colorIdx ? 'is-active' : ''}`}
                onClick={() => setColorIdx(i)}
              >
                <img src={c.image} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        <div className="pdp__info">
          <p className="eyebrow">{categoryName(product.category)}</p>
          <h1>{product.name}</h1>
          <p className="pdp__price">
            {size ? `$${priceFor(product, size)}` : `From $${product.price}`}
            <span>{size ? ` · Size ${size}` : ' · Price depends on size'}</span>
          </p>
          <p className="pdp__desc">{product.description}</p>

          <div className="pdp__row">
            <span className="pdp__label">
              Colour <strong>{color.name}</strong>
            </span>
            <ColorDots colors={product.colors} active={colorIdx} onChange={setColorIdx} />
          </div>

          <div className={`pdp__row ${shake ? 'is-shaking' : ''}`}>
            <span className="pdp__label">
              Size {size ? <strong>{size}</strong> : <span className="hint">pick one</span>}
            </span>
            <SizePicker available={product.sizes} active={size} onChange={setSize} prices={product.prices} />
          </div>

          <div className="pdp__buy">
            <div className="qty qty--lg">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                −
              </button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(9, q + 1))} aria-label="Increase quantity">
                +
              </button>
            </div>
            <button className={`add-btn ${size ? 'is-ready' : ''}`} onClick={add}>
              {size ? `Add to bag · $${priceFor(product, size) * qty}` : 'Pick a size'}
            </button>
          </div>

          <ul className="pdp__perks">
            <li>Free delivery over $60</li>
            <li>30-day returns</li>
            <li>Printed to order, ships in 2 to 4 days</li>
          </ul>

          <Accordion title="Fabric & fit" open>
            <p>{product.fabric}</p>
          </Accordion>
          <Accordion title="Size & price">
            <table className="size-table">
              <tbody>
                {product.sizes.map((s) => (
                  <tr key={s}>
                    <th>{s}</th>
                    <td>${product.prices[s]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Accordion>
          <Accordion title="Care">
            <p>Wash cold, inside out. Hang to dry. Don&rsquo;t iron over the print.</p>
          </Accordion>
        </div>
      </div>

      <section className="section related">
        <div className="section__head">
          <div>
            <p className="eyebrow">Hang it next to</p>
            <h2>
              You might also <em>like</em>
            </h2>
          </div>
        </div>
        <div className="grid">
          {related.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>
    </>
  )
}

export default function ProductPage() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const product = getProduct(id)

  if (!product)
    return (
      <div className="page notfound">
        <h1>
          That piece is <em>off the rail.</em>
        </h1>
        <p>We couldn&rsquo;t find it. It may have sold out.</p>
        <Link to="/shop" className="pill-link">
          Back to the shop
        </Link>
      </div>
    )

  const c = Number(params.get('color'))
  const initialColor = c >= 0 && c < product.colors.length ? c : 0

  return (
    <div className="page">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/shop">Shop</Link>
        <span>/</span>
        <Link to={`/shop?category=${product.category}`}>{categoryName(product.category)}</Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>
      {/* key: a new product (or colour link) starts fresh */}
      <ProductView key={`${product.id}-${initialColor}`} product={product} initialColor={initialColor} />
    </div>
  )
}
