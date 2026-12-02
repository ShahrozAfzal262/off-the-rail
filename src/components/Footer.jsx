import { Link } from 'react-router-dom'
import { CATEGORIES } from '../data/products'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div>
          <Link to="/" className="footer__logo">
            Off the Rail
          </Link>
          <p>Tees hung with care. A small run every week.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link to="/shop">All pieces</Link>
          {CATEGORIES.map((c) => (
            <Link key={c.id} to={`/shop?category=${c.id}`}>
              {c.name}
            </Link>
          ))}
        </div>
        <div>
          <h4>Help</h4>
          <span>Free delivery over $60</span>
          <span>30-day returns</span>
          <span>Sizes S to XL</span>
        </div>
        <div>
          <h4>Studio</h4>
          <Link to="/#about">About us</Link>
          <Link to="/#new-in">New in</Link>
        </div>
      </div>
      <div className="footer__base">
        <span>© 2026 Off the Rail</span>
        <span>Product photography based on Unsplash photos</span>
      </div>
    </footer>
  )
}
