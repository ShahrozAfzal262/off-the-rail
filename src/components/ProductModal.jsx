import { useEffect, useState } from 'react'
import ColorDots from './ColorDots'
import SizePicker from './SizePicker'
import Hanger from './Hanger'
import GarmentImage from './GarmentImage'
import { priceFor } from '../data/products'

// Detail view from the reference: no panel, the whole store blurs and the
// piece floats in the middle on its hanger, with arrows either side.
function ProductDetail({ product, initialColor, direction, onPrev, onNext, onAdd }) {
  const [colorIdx, setColorIdx] = useState(initialColor)
  const [size, setSize] = useState(null)
  const [shake, setShake] = useState(false)
  const color = product.colors[colorIdx]

  const handleAdd = () => {
    if (!size) {
      setShake(true)
      setTimeout(() => setShake(false), 500)
      return
    }
    onAdd(product, colorIdx, size)
  }

  return (
    <div className="detail">
      <div className="detail__stage">
        <button className="detail__arrow" onClick={onPrev} aria-label="Previous piece">
          ‹
        </button>

        {/* turns in like a piece on a hanger */}
        <div className={`detail__piece detail__piece--${direction}`}>
          <Hanger />
          <div className="detail__photos">
            {/* every colour is stacked so a swap crossfades */}
            {product.colors.map((c, i) => (
              <GarmentImage
                key={c.name}
                image={c.image}
                tint={c.tint} blend={c.blend}
                loading="eager"
                alt={i === colorIdx ? `${product.name} in ${c.name}` : ''}
                className={`detail__photo ${i === colorIdx ? 'is-active' : ''}`}
              />
            ))}
          </div>
        </div>

        <button className="detail__arrow" onClick={onNext} aria-label="Next piece">
          ›
        </button>
      </div>

      <div className="detail__info">
        <h2 id="detail-title">
          <em>{product.name}</em>
        </h2>
        <p className="detail__desc">{product.description}</p>
        <p className="detail__price">
          {size ? `$${priceFor(product, size)}` : `From $${product.price}`} <span>· {size ? `Size ${size}` : 'In stock'}</span>
        </p>

        <div className="detail__row">
          <ColorDots colors={product.colors} active={colorIdx} onChange={setColorIdx} />
          <span className="detail__label">{color.name}</span>
        </div>

        <div className={`detail__row ${shake ? 'is-shaking' : ''}`}>
          <SizePicker available={product.sizes} active={size} onChange={setSize} prices={product.prices} />
        </div>

        <button className={`add-btn ${size ? 'is-ready' : ''}`} onClick={handleAdd}>
          {size ? `Add to bag · $${priceFor(product, size)}` : 'Pick a size'}
        </button>
      </div>
    </div>
  )
}

export default function ProductModal({ products, index, initialColor = 0, onClose, onNavigate, onAdd }) {
  const [direction, setDirection] = useState('in')
  const product = products[index]

  const go = (dir) => {
    setDirection(dir > 0 ? 'next' : 'prev')
    onNavigate(dir)
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  })

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={onClose}>
      <button className="modal__close" onClick={onClose}>
        Close <span aria-hidden="true">×</span>
      </button>

      <div className="modal__content" onClick={(e) => e.stopPropagation()}>
        <ProductDetail
          key={index}
          product={product}
          initialColor={initialColor}
          direction={direction}
          onPrev={() => go(-1)}
          onNext={() => go(1)}
          onAdd={onAdd}
        />
      </div>
    </div>
  )
}
