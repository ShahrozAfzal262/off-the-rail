import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import ProductCard from './ProductCard'
import { products } from '../data/products'

export default function NewIn() {
  const list = products.slice(0, 8)
  return (
    <section className="section" id="new-in">
      <Reveal className="section__head">
        <div>
          <p className="eyebrow">Just hung</p>
          <h2>
            New on the <em>rail</em>
          </h2>
        </div>
        <Link to="/shop" className="pill-link">
          Shop all {products.length}
        </Link>
      </Reveal>
      <div className="grid">
        {list.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 90}>
            <ProductCard product={p} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
