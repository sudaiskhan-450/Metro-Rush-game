import { Link } from 'react-router-dom'
import { FaGithub, FaTrainSubway } from 'react-icons/fa6'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-icon"><FaTrainSubway /></span>
            <span>METRO<span className="brand-accent">RUSH</span></span>
          </Link>
          <p className="footer-description">
            Run fast. Think faster. Own the tracks.
          </p>
        </div>

        <div className="footer-credit">
          <span>DESIGNED & DEVELOPED BY</span>
          <strong>Sudais Khan</strong>
          <a href="https://github.com/sudaiskhan-450" target="_blank" rel="noreferrer">
            <FaGithub /> GitHub
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Metro Rush</span>
        <span>Made with dedication by Sudais Khan</span>
      </div>
    </footer>
  )
}

export default Footer
