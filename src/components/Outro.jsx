import { useEffect, useRef, useState } from 'react'
import GarmentImage from './GarmentImage'

// The end card from the reference: the rail dims and goes soft, then the
// script name and "Save this for your next build" fade up out of a blur.
export default function Outro({ items }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([e]) => setShown(e.isIntersecting), { threshold: 0.45 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="outro" ref={ref} className={`outro ${shown ? 'is-shown' : ''}`}>
      {/* the rail again, dimmed and blurred behind the words */}
      <div className="outro__rail" aria-hidden="true">
        {items.map((it, i) => {
          const c = it.product.colors[it.colorIdx]
          return <GarmentImage key={i} className="outro__piece" image={c.image} tint={c.tint} blend={c.blend} />
        })}
      </div>

      <div className="outro__words">
        <p className="outro__logo">Off the Rail</p>
        <p className="outro__line">
          <span>Save</span> <span>this</span> <span>for</span> <span>your</span>{' '}
          <em className="outro__lime">
            <span>next</span> <span>build</span>
          </em>
        </p>
      </div>
    </section>
  )
}
