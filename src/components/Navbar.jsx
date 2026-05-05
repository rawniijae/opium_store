import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../context/AppContext'
import { useAuth } from '../context/AppContext'
import { searchProducts } from '../data/products'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const { count } = useCart()
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const searchRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      setSearchResults(searchProducts(searchQuery).slice(0, 5))
    } else {
      setSearchResults([])
    }
  }, [searchQuery])

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchRef.current?.focus(), 100)
  }, [searchOpen])

  const handleSearchSelect = (id) => {
    setSearchOpen(false)
    setSearchQuery('')
    navigate(`/product/${id}`)
  }

  const navLinks = [
    { label: 'SHOP', to: '/shop' },
    { label: 'MEN', to: '/men' },
    { label: 'WOMEN', to: '/women' },
    { label: 'DROPS', to: '/drops' },
    { label: 'ABOUT', to: '/about' },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <Link to="/" className="nav-logo">OPIUM</Link>

        <ul className="nav-links">
          {navLinks.map(l => (
            <li key={l.to}>
              <Link to={l.to} className={`nav-link ${location.pathname === l.to ? 'active' : ''}`}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          {/* Search */}
          <button className="nav-icon-btn" onClick={() => setSearchOpen(v => !v)} aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>

          {/* Account */}
          {user ? (
            <div className="nav-user-menu">
              <Link to="/account" className="nav-icon-btn nav-account-btn" aria-label="My Account">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
              </Link>
            </div>
          ) : (
            <Link to="/login" className="nav-icon-btn" aria-label="Login">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            </Link>
          )}

          {/* Cart */}
          <Link to="/cart" className="nav-cart-btn" aria-label={`Cart, ${count} items`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {count > 0 && <span className="cart-badge">{count}</span>}
          </Link>

          {/* Hamburger */}
          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span/><span/><span/>
          </button>
        </div>
      </div>

      {/* Search overlay */}
      {searchOpen && (
        <div className="search-overlay">
          <div className="search-box">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              ref={searchRef}
              type="text"
              placeholder="Search products, brands..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button onClick={() => { setSearchOpen(false); setSearchQuery('') }} className="search-close">✕</button>
          </div>
          {searchResults.length > 0 && (
            <ul className="search-results">
              {searchResults.map(p => (
                <li key={p.id} onClick={() => handleSearchSelect(p.id)} className="search-result-item">
                  <img src={p.image} alt={p.name} className="search-result-img" />
                  <div>
                    <p className="search-result-name">{p.name}</p>
                    <p className="search-result-brand">{p.brand}</p>
                  </div>
                  <span className="search-result-price">₹{p.price.toLocaleString('en-IN')}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Mobile menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {navLinks.map(l => (
          <Link key={l.to} to={l.to} className="mobile-link">{l.label}</Link>
        ))}
        {user ? (
          <>
            <Link to="/account" className="mobile-link">MY ACCOUNT</Link>
            <button onClick={logout} className="mobile-link mobile-logout">LOGOUT</button>
          </>
        ) : (
          <Link to="/login" className="mobile-link">LOGIN / SIGNUP</Link>
        )}
      </div>
    </nav>
  )
}
