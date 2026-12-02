import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { CATEGORIES, products } from '../data/products'

// Three category tiles; each fans out three of its pieces on hover.
export default function Categories() {
  return (
    <section className="section section--tint" id="categories">
      <Reveal className="section__head section__head--center">
        <div>
          <p className="eyebrow">Find your fit</p>
          <h2>
            Shop by <em>category</em>
          </h2>
        </div>
      </Reveal>
      <div className="cats">
        {CATEGORIES.map((cat, i) => {
          const items = products.filter((p) => p.category === cat.id)
          // a long-sleeve tile with one product shows three of its colours
          const pics =
            items.length >= 3
              ? items.slice(0, 3).map((p) => p.colors[0].image)
              : items[0].colors.slice(0, 3).map((c) => c.image)
          return (
            <Reveal key={cat.id} delay={i * 120}>
              <Link to={`/shop?category=${cat.id}`} className="cat">
                <div className="cat__fan" aria-hidden="true">
                  {pics.map((src, k) => (
                    <img key={src} src={src} alt="" loading="lazy" style={{ '--k': k - 1 }} />
                  ))}
                </div>
                <div className="cat__text">
                  <h3>{cat.name}</h3>
                  <p>{cat.blurb}</p>
                  <span className="cat__count">
                    {items.length} {items.length === 1 ? 'piece' : 'pieces'} →
                  </span>
                </div>
              </Link>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
