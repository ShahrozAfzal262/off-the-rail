import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import { getProduct, products } from '../data/products'

const VALUES = [
  { icon: 'M4 7h16M4 12h16M4 17h10', title: 'Heavy cotton', text: '180 to 240 gsm, pre-washed so it never shrinks.' },
  { icon: 'M12 3v18M5 10l7-7 7 7', title: 'Printed to order', text: 'Screen-printed after you order. No dead stock.' },
  { icon: 'M3 12a9 9 0 1 0 3-6.7M3 4v4h4', title: '30-day returns', text: 'Not right? Send it back, postage on us.' },
  { icon: 'M3 7h11v9H3zM14 10h4l3 3v3h-7', title: 'Free delivery', text: 'On every order over $60, in 2 to 4 days.' },
]

const colourways = products.reduce((n, p) => n + p.colors.length, 0)
const STATS = [
  { value: products.length, label: 'pieces on the rail' },
  { value: colourways, label: 'colourways' },
  { value: 240, label: 'gsm, our heaviest' },
]

// Counts up from 0 the first time it scrolls into view
function CountUp({ to }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - start) / 1400)
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to])
  return <span ref={ref}>{n}</span>
}

// three of our own pieces on a little rail
const RAIL = [
  ['zero-five-tee', 0],
  ['sun-club-tee', 0],
  ['heather-tee', 2],
].map(([id, c]) => getProduct(id).colors[c].image)

export default function About() {
  return (
    <section className="section about2" id="about">
      <Reveal className="about2__visual">
        <div className="about2__rail" aria-hidden="true">
          <span className="about2__bar" />
          {RAIL.map((src, i) => (
            <img key={src} src={src} alt="" loading="lazy" style={{ '--k': i - 1 }} />
          ))}
        </div>
        <span className="about2__stamp">est. 2026</span>
      </Reveal>

      <Reveal className="about2__story" delay={120}>
        <p className="eyebrow">About us</p>
        <h2>
          One rail, <em>no restocks.</em>
        </h2>
        <p>
          Off the Rail started as a single clothes rail and a handful of tees we actually wanted to wear. Every week
          we hang a small run of pieces. When they&rsquo;re gone, they&rsquo;re gone, and something new goes up.
        </p>
        <div className="about2__stats">
          {STATS.map((s) => (
            <div key={s.label}>
              <strong>
                <CountUp to={s.value} />
              </strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="about2__values">
        {VALUES.map((v, i) => (
          <Reveal key={v.title} className="value2" delay={i * 90}>
            <span className="value2__icon">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d={v.icon} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
