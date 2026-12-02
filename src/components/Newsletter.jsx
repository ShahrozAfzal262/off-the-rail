import { useState } from 'react'
import Reveal from './Reveal'

// Sign-up box. Nothing is sent anywhere yet: it only thanks the visitor.
export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  return (
    <section className="section">
      <Reveal className="news">
        <div>
          <p className="eyebrow">First dibs</p>
          <h2>
            Hear when the <em>rail changes.</em>
          </h2>
          <p>One short email when new pieces go up. No spam, unsubscribe any time.</p>
        </div>
        {done ? (
          <p className="news__done">Thanks! You&rsquo;re on the list.</p>
        ) : (
          <form
            className="news__form"
            onSubmit={(e) => {
              e.preventDefault()
              if (email.includes('@')) setDone(true)
            }}
          >
            <label className="sr-only" htmlFor="news-email">
              Email
            </label>
            <input
              id="news-email"
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="add-btn is-ready" type="submit">
              Sign me up
            </button>
          </form>
        )}
      </Reveal>
    </section>
  )
}
