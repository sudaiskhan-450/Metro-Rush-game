import { Link, NavLink, useNavigate } from 'react-router-dom'
import { FaTrainSubway, FaBars, FaXmark } from 'react-icons/fa6'
import { useState } from 'react'

function Navbar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'How to Play', path: '/how-to-play' },
    { name: 'Leaderboard', path: '/leaderboard' },
    { name: 'Ratings', path: '/ratings' }
  ]

  const handlePlay = () => {
    setOpen(false)
    navigate('/game')
  }

  return (
    <header className="site-nav">
      <div className="nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-icon"><FaTrainSubway /></span>
          <span>METRO<span className="brand-accent">RUSH</span></span>
        </Link>

        <nav className={`nav-links ${open ? 'nav-open' : ''}`}>
          {links.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {link.name}
            </NavLink>
          ))}

          <button
            type="button"
            className="nav-play"
            onClick={handlePlay}
          >
            PLAY NOW <span>?</span>
          </button>
        </nav>

        <button
          type="button"
          className="mobile-menu"
          onClick={() => setOpen(prev => !prev)}
          aria-label="Toggle navigation"
        >
          {open ? <FaXmark /> : <FaBars />}
        </button>
      </div>
    </header>
  )
}

export default Navbar
