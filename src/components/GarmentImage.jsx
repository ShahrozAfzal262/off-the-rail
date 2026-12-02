// Shows a cut-out garment. When the colour has a `tint`, a layer of that colour
// is blended over the photo and masked to the garment's own shape, so only
// the fabric changes colour and the real folds and shadows stay.
// `blend`: multiply (white tees), screen (black tees), color (coloured tees).
export default function GarmentImage({ image, tint, blend = 'multiply', alt = '', className = '', loading = 'lazy' }) {
  return (
    <div className={`gimg ${className}`} style={{ '--mask': `url("${image}")` }}>
      <img src={image} alt={alt} loading={loading} draggable="false" />
      <span
        className="gimg__tint"
        style={{ background: tint || 'transparent', opacity: tint ? 1 : 0, mixBlendMode: blend }}
      />
    </div>
  )
}
