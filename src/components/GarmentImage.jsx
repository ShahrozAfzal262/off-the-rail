// A garment photo (background removed, on its own hanger). The mask variable
// lets CSS shade the fabric itself, e.g. the fold shadow on the rail.
export default function GarmentImage({ image, alt = '', className = '', loading = 'lazy', style }) {
  return (
    <div className={`gimg ${className}`} style={{ '--mask': `url("${image}")`, ...style }}>
      <img src={image} alt={alt} loading={loading} draggable="false" />
    </div>
  )
}
