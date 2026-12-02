import Hanger from './Hanger'
import GarmentImage from './GarmentImage'

// One piece on the rail, facing you. When it becomes the active piece it
// grows on its hanger and the rail makes room for it.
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
          <Hanger />
          <GarmentImage className="garment__pic" image={color.image} tint={color.tint} blend={color.blend} />
        </div>
      </button>
    </li>
  )
}
