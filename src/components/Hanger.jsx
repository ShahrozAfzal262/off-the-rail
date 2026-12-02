// Hanger drawn in SVG. Seen from the side (pieces at rest on the rail) it is
// just a hook over a short dark edge; facing you it opens to the full bar.
export default function Hanger() {
  return (
    <svg className="hanger" viewBox="0 0 120 40" aria-hidden="true">
      <path
        className="hanger__hook"
        d="M60 18c0-5 7-5 7-10a7 7 0 0 0-14 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <rect className="hanger__edge" x="56" y="16" width="8" height="22" rx="3" fill="currentColor" />
      <path
        className="hanger__bar"
        d="M60 18 10 36h100L60 18Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}
