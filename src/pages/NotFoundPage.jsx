import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="page notfound">
      <h1>
        This page fell <em>off the rail.</em>
      </h1>
      <p>There&rsquo;s nothing here. Let&rsquo;s get you back to the clothes.</p>
      <Link to="/" className="pill-link">
        Go home
      </Link>
    </div>
  )
}
