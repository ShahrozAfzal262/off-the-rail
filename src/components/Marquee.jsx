const ITEMS = [
  'Free delivery over $60',
  'New pieces every Friday',
  'Free returns within 30 days',
  'Printed and stitched to order',
  'One rail, no restocks',
]

// The navy strip along the bottom of the store, scrolling on a loop.
// The list is doubled so the loop has no visible seam.
export default function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((t, i) => (
          <span key={i}>
            {t}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}
