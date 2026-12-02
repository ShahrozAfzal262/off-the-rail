// "Added to bag" pill from the reference. Sits above the detail view and the
// rail, and opens the bag.
export default function Toast({ toast, onViewBag }) {
  return (
    <div className={`toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
      {toast && (
        <>
          <span>
            Added to bag: {toast.name} {toast.color}, {toast.size}
          </span>
          <button onClick={onViewBag}>View bag</button>
        </>
      )}
    </div>
  )
}
