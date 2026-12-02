export default function ColorDots({ colors, active, onChange, size = 'md' }) {
  return (
    <div className={`color-dots color-dots--${size}`} role="radiogroup" aria-label="Colour">
      {colors.map((c, i) => (
        <button
          key={c.name}
          role="radio"
          aria-checked={i === active}
          aria-label={c.name}
          title={c.name}
          className={`color-dot ${i === active ? 'is-active' : ''}`}
          style={{ '--dot': c.hex }}
          onClick={(e) => {
            e.stopPropagation()
            onChange(i)
          }}
        />
      ))}
    </div>
  )
}
