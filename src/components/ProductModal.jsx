import { useEffect, useState } from 'react'
import { Link, useViewTransitionState } from 'react-router-dom'
import ColorDots from './ColorDots'
import SizePicker from './SizePicker'
import GarmentImage from './GarmentImage'
import { priceFor } from '../data/products'
import { useStore } from '../context/StoreContext'

// Quick view from the reference: the whole store blurs and the piece floats
// in the middle on its hanger, with arrows either side.
function ProductDetail({ product, initialColor, direction, onPrev, onNext, onAdd, onClose }) {
  const [colorIdx, setColorIdx] = useState(initialColor)
  const [size, setSize] = useState(null)
  const [shake, setShake] = useState(false)
  const color = product.colors[colorIdx]
  const href = `/product/${product.id}?color=${colorIdx}`
  // while the page changes to this product, this photo flies across to it
  const flying = useViewTransitionState(href)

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

        <div className={`detail__piece detail__piece--${direction}`}>
          <div className="detail__photos">
            {product.colors.map((c, i) => (
              <GarmentImage
                key={c.key}
                image={c.image}
                loading="eager"
                alt={i === colorIdx ? `${product.name} in ${c.name}` : ''}
                className={`detail__photo ${i === colorIdx ? 'is-active' : ''}`}
                style={flying && i === colorIdx ? { viewTransitionName: 'garment' } : undefined}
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
          {size ? `$${priceFor(product, size)}` : `From $${product.price}`}{' '}
          <span>· {size ? `Size ${size}` : 'In stock'}</span>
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
        <Link className="detail__more" to={href} viewTransition onClick={onClose}>
          See full details â†’
        </Link>
      </div>
    </div>
  )
}

export default function ProductModal() {
  const { quickView, moveQuickView, closeQuickView, addToBag } = useStore()
  const [direction, setDirection] = useState('in')
  const open = !!quickView

  const go = (dir) => {
    setDirection(dir > 0 ? 'next' : 'prev')
    moveQuickView(dir)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') closeQuickView()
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

  useEffect(() => {
    if (!open) setDirection('in')
  }, [open])

  if (!open) return null
  const item = quickView.list[quickView.index]
  const initial = quickView.colorIdx || item.colorIdx || 0

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={closeQuickView}>
      <button className="modal__close" onClick={closeQuickView}>
        Close <span aria-hidden="true">×</span>
      </button>
      <div className="modal__content" onClick={(e) => e.stopPropagation()}>
        <ProductDetail
          key={quickView.index}
          product={item.product}
          initialColor={initial}
          direction={direction}
          onPrev={() => go(-1)}
          onNext={() => go(1)}
          onAdd={addToBag}
          onClose={closeQuickView}
        />
      </div>
    </div>
  )
}
