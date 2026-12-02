import { useEffect, useState } from 'react'

export default function Header({ bagCount, onOpenBag }) {
  const [bump, setBump] = useState(false)

  // Little bounce on the bag every time something is added
  useEffect(() => {
    if (bagCount === 0) return
    setBump(true)
    const t = setTimeout(() => setBump(false), 450)
    return () => clearTimeout(t)
  }, [bagCount])

  return (
    <header className="header">
      <a href="#outro" className="header__side">
        About
      </a>

      <a href="#top" className="logo" aria-label="Off the Rail home">
        <span className="logo__off">Off the</span>
        <span className="logo__rail">Rail</span>
      </a>

      <div className="header__right">
        <a href="#outro" className="header__side">
          Contact
        </a>
        <button
          className={`bag-btn ${bump ? 'is-bumping' : ''}`}
          onClick={onOpenBag}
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
    </header>
  )
}
