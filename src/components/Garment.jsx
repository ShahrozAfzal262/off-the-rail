import GarmentImage from './GarmentImage'

// One piece on the rail, on its own wooden hanger. It hangs side-on until
// it is the active piece, then turns to face you and the rail makes room.
export default function Garment({ product, colorIdx, index, isActive, onOpen, onActivate }) {
  const color = product.colors[colorIdx]

  return (
    <li
      className={`garment ${isActive ? 'is-active' : ''}`}
      style={{ '--i': index }}
      onMouseEnter={() => onActivate(index)}
    >
      <button
        className="garment__btn"
        onFocus={() => onActivate(index)}
        onClick={() => (isActive ? onOpen(index) : onActivate(index))}
        aria-label={`${product.name} in ${color.name}, from $${product.price}`}
        aria-pressed={isActive}
      >
        <div className="garment-sway">
          <GarmentImage className="garment__pic" image={color.image} loading="eager" />
        </div>
      </button>
    </li>
  )
}
