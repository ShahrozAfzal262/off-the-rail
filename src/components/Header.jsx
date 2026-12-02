import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

const LINKS = [
  { to: '/shop', label: 'Shop all' },
  { to: '/shop?category=graphic', label: 'Graphic' },
  { to: '/shop?category=essentials', label: 'Essentials' },
  { to: '/#about', label: 'About' },
]

export default function Header() {
  const { bagCount, openBag } = useStore()
  const [bump, setBump] = useState(false)
  const [menu, setMenu] = useState(false)
  const location = useLocation()

  useEffect(() => setMenu(false), [location])

  // Little bounce on the bag every time something is added
  useEffect(() => {
    if (bagCount === 0) return
    setBump(true)
    const t = setTimeout(() => setBump(false), 450)
    return () => clearTimeout(t)
  }, [bagCount])

  return (
    <header className={`header ${menu ? 'menu-open' : ''}`}>
      <nav className="header__nav" aria-label="Main">
        <button className="menu-btn" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-label="Menu">
          <span />
          <span />
        </button>
        {LINKS.slice(0, 2).map((l) => (
          <NavLink key={l.to} to={l.to} className="header__side" end>
            {l.label}
          </NavLink>
        ))}
      </nav>

      <Link to="/" className="logo" aria-label="Off the Rail home">
        <span className="logo__off">Off the</span>
        <span className="logo__rail">Rail</span>
      </Link>

      <div className="header__right">
        <Link to="/#about" className="header__side">
          About
        </Link>
        <button
          className={`bag-btn ${bump ? 'is-bumping' : ''}`}
          onClick={openBag}
          aria-label={`Open bag, ${bagCount} items`}
        >
          <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
            <path
              d="M6 8h12l-1 12H7L6 8Zm3 0V6a3 3 0 0 1 6 0v2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
          {bagCount > 0 && <span className="bag-btn__count">{bagCount}</span>}
        </button>
      </div>

      {/* phone menu */}
      <div className="mobile-menu" aria-hidden={!menu}>
        {LINKS.map((l) => (
          <Link key={l.to} to={l.to}>
            {l.label}
          </Link>
        ))}
      </div>
    </header>
  )
}
