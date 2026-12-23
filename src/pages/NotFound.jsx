import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main className="not-found">
      <strong>404</strong>
      <h1>WRONG TRACK!</h1>
      <p>This page does not exist.</p>
      <Link to="/" className="primary-button">BACK HOME</Link>
    </main>
  )
}

export default NotFound
