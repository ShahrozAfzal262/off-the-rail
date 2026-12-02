import { useStore } from '../context/StoreContext'

// "Added to bag" pill: sits above everything and opens the bag.
export default function Toast() {
  const { toast, openBag } = useStore()
  return (
    <div className={`toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
      {toast && (
        <>
          <span>
            Added to bag: {toast.name} {toast.color}, {toast.size}
          </span>
          <button onClick={openBag}>View bag</button>
        </>
      )}
    </div>
  )
}
