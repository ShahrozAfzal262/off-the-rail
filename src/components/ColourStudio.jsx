import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import GarmentImage from './GarmentImage'
import { getProduct } from '../data/products'

// One cut, every colour: the Studio Tee cycles through its colourways on its
// own until you pick one.
export default function ColourStudio() {
  const product = getProduct('studio-tee')
  const [idx, setIdx] = useState(0)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!auto) return
    const t = setInterval(() => setIdx((i) => (i + 1) % product.colors.length), 2200)
    return () => clearInterval(t)
  }, [auto, product.colors.length])

  const color = product.colors[idx]

  return (
    <section className="studio" style={{ '--studio': color.hex }}>
      <div className="studio__glow" aria-hidden="true" />
      <Reveal className="studio__pic">
        <span className="studio__rail" aria-hidden="true" />
        {product.colors.map((c, i) => (
          <GarmentImage
            key={c.key}
            image={c.image}
            alt={i === idx ? `${product.name} in ${c.name}` : ''}
            className={`studio__img ${i === idx ? 'is-active' : ''}`}
          />
        ))}
      </Reveal>
      <Reveal className="studio__text" delay={120}>
        <p className="eyebrow">Colourways</p>
        <h2>
          One cut, <em>every colour.</em>
        </h2>
        <p>
          The Studio Tee comes in {product.colors.length} colours. Same weight, same fit, same straight hem. Pick
          the one that feels like you.
        </p>
        <div className="studio__swatches" role="radiogroup" aria-label="Colour">
          {product.colors.map((c, i) => (
            <button
              key={c.key}
              role="radio"
              aria-checked={i === idx}
              className={`studio__swatch ${i === idx ? 'is-active' : ''}`}
              style={{ '--dot': c.hex }}
              onClick={() => {
                setAuto(false)
                setIdx(i)
              }}
            >
              <span />
              {c.name}
            </button>
          ))}
        </div>
        <Link to={`/product/${product.id}?color=${idx}`} className="add-btn is-ready studio__cta">
          Shop {color.name} · from ${product.price}
        </Link>
      </Reveal>
    </section>
  )
}
