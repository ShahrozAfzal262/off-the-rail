import { useState } from 'react'
import { Link, useViewTransitionState } from 'react-router-dom'
import GarmentImage from './GarmentImage'
import ColorDots from './ColorDots'
import { categoryName } from '../data/products'

// Product tile: the garment hangs from a little rail at the top of the card
// and swings when you point at it. Colour dots swap the photo in place.
export default function ProductCard({ product, index = 0 }) {
  const [colorIdx, setColorIdx] = useState(0)
  const color = product.colors[colorIdx]
  const href = `/product/${product.id}${colorIdx ? `?color=${colorIdx}` : ''}`
  // while the page changes to this product, this card's shirt is the one that
  // flies across to the product page (they share a view-transition name)
  const flying = useViewTransitionState(href)

  return (
    <article className="card" style={{ '--i': index }}>
      <Link to={href} viewTransition className="card__media" aria-label={`${product.name} in ${color.name}`}>
        <span className="card__rail" aria-hidden="true" />
        {product.badge && <span className="card__badge">{product.badge}</span>}
        <div className="card__swing">
          {/* every colour is stacked so a swap crossfades */}
          {product.colors.map((c, i) => (
            <GarmentImage
              key={c.key}
              image={c.image}
              alt={i === colorIdx ? `${product.name} in ${c.name}` : ''}
              className={`card__img ${i === colorIdx ? 'is-active' : ''}`}
              style={flying && i === colorIdx ? { viewTransitionName: 'garment' } : undefined}
            />
          ))}
        </div>
        <span className="card__cta">View piece</span>
      </Link>

      <div className="card__body">
        <p className="card__cat">{categoryName(product.category)}</p>
        <div className="card__top">
          <h3>
            <Link to={href} viewTransition>
              {product.name}
            </Link>
          </h3>
          <span className="card__price">from ${product.price}</span>
        </div>
        <div className="card__colors">
          <ColorDots colors={product.colors} active={colorIdx} onChange={setColorIdx} />
          <span>{color.name}</span>
        </div>
      </div>
    </article>
  )
}
