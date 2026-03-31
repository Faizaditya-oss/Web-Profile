import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="nav-logo" style={{ textDecoration: 'none' }}>
          <span className="logo-mark">◆</span>
          <span className="logo-text">NEXORA</span>
        </div>
        <p className="footer-copy">© 2026 Nexora. All rights reserved.</p>
        <div className="footer-links">
          {/* Link dari react-router-dom — navigasi tanpa reload */}
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/team">Team</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  )
}