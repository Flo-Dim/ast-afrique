import React, { useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useI18n } from './i18n'

export default function App() {
  const navigate = useNavigate()
  const { lang, setLang, t } = useI18n()
  const [menuOpen, setMenuOpen] = useState(false)

  // Close menu when link clicked (mobile)
  const handleLinkClick = () => {
    if (menuOpen) setMenuOpen(false)
  }

  return (
    <div className="site-wrapper">
      <header className="site-header">
        {/* Logo */}
        <div className="logo" onClick={() => navigate('/')}>
          <img
            src="/src/assets/logo.png"
            alt="Logo"
            style={{
              maxWidth: '200px',
              width: '100%',
              height: 'auto'
            }}
          />
        </div>

        {/* Hamburger Menu */}
        <div
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Navigation */}
        <nav className={menuOpen ? 'show' : ''}>
          <Link to="/" onClick={handleLinkClick}>{t.nav.home}</Link>
          <Link to="/about" onClick={handleLinkClick}>{t.nav.about}</Link>
          <Link to="/why-commerce" onClick={handleLinkClick}>{t.nav.why}</Link>
          <Link to="/testimonials" onClick={handleLinkClick}>{t.nav.testimonials}</Link>
          <Link to="/contact" onClick={handleLinkClick}>{t.nav.contact}</Link>
          <button
            className="apply-btn"
            onClick={() => {
              setMenuOpen(false)
              navigate('/apply')
            }}
          >
            {t.nav.apply}
          </button>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            style={{ marginLeft: 12 }}
          >
            <option value="fr">FR</option>
            <option value="en">EN</option>
          </select>
        </nav>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-left">
            <div className="logo">{t.siteTitle}</div>
            <p className="footer-tagline">Empowering Students for Success</p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/about" onClick={handleLinkClick}>{t.nav.about}</a></li>
              <li><a href="/services" onClick={handleLinkClick}>Services</a></li>
              <li><a href="/team" onClick={handleLinkClick}>Team</a></li>
              <li><a href="/apply" onClick={handleLinkClick}>{t.nav.apply}</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact</h4>
            <ul>
              <li>info@astafrique.com</li>
              <li>123-456-7830</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} ASTAfrique. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
