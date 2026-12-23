import { FaTrophy } from 'react-icons/fa6'
import { Link } from 'react-router-dom'

function Leaderboard() {
  return (
    <main className="content-page">
      <section className="page-hero">
        <span className="section-kicker">CHASE THE RECORD</span>
        <h1>THE <span>LEADERBOARD</span></h1>
        <p>Your next personal best is waiting.</p>
      </section>

      <section className="leaderboard-empty">
        <FaTrophy />
        <h2>YOUR RECORD STARTS HERE</h2>
        <p>Play a run and try to beat your best score.</p>
        <Link to="/game" className="primary-button">PLAY NOW ↗</Link>
        <small>Online global rankings will require a shared database and are not enabled yet.</small>
      </section>
    </main>
  )
}

export default Leaderboard
