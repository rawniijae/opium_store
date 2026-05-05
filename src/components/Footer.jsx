import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-logo">OPIUM</span>
            <p className="footer-tag">Clothes without excess.<br />Only drip.</p>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            {[['Shop','/shop'],['Men','/men'],['Women','/women'],['Drops','/drops'],['About','/about']].map(([l,to])=>(
              <Link key={to} to={to} className="footer-link">{l}</Link>
            ))}
          </nav>
          <div className="footer-nl">
            <p className="footer-nl-label">JOIN THE INNER CIRCLE</p>
            <div className="footer-nl-row">
              <input type="email" placeholder="your@email.com" className="footer-nl-input" aria-label="Email for newsletter" />
              <button className="footer-nl-btn" aria-label="Subscribe">→</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copy">© 2025 OPIUM. All rights reserved.</p>
          <div className="footer-socials">
            {['Instagram','TikTok','Twitter'].map(s=>(
              <a key={s} href="#" className="social-link" aria-label={s}>{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
