import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AppContext'
import { useCart } from '../context/AppContext'
import { formatPrice } from '../data/products'
import './Account.css'

export default function Account() {
  const { user, logout } = useAuth()
  const { items, total } = useCart()
  const navigate = useNavigate()

  if (!user) {
    return (
      <main className="account-page">
        <div className="account-gate glass-card">
          <h1>You're not logged in</h1>
          <Link to="/login" className="acc-btn">LOGIN / SIGNUP</Link>
        </div>
      </main>
    )
  }

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <main className="account-page">
      <div className="account-header">
        <div className="acc-avatar">{user.displayName?.[0]?.toUpperCase() || '✦'}</div>
        <div>
          <h1 className="acc-name">{user.displayName || 'OPIUM Member'}</h1>
          <p className="acc-email">{user.email}</p>
        </div>
      </div>

      <div className="account-grid">
        {/* Cart summary */}
        <div className="acc-card glass-card">
          <h2 className="acc-card-title">YOUR BAG</h2>
          {items.length === 0 ? (
            <p className="acc-empty">Your bag is empty. <Link to="/shop" className="acc-link">Start shopping ↗</Link></p>
          ) : (
            <>
              {items.map(item => (
                <div key={`${item.id}-${item.size}`} className="acc-cart-item">
                  <img src={item.image} alt={item.name} className="acc-cart-img" />
                  <div className="acc-cart-info">
                    <p className="acc-cart-name">{item.name}</p>
                    <p className="acc-cart-meta">{item.brand} · Size {item.size} · Qty {item.qty}</p>
                  </div>
                  <p className="acc-cart-price">{formatPrice(item.price * item.qty)}</p>
                </div>
              ))}
              <div className="acc-cart-total">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <Link to="/cart" className="acc-btn acc-btn-sm">VIEW BAG</Link>
            </>
          )}
        </div>

        {/* Settings */}
        <div className="acc-card glass-card">
          <h2 className="acc-card-title">SETTINGS</h2>
          <div className="acc-settings">
            <div className="acc-setting-row">
              <span className="acc-setting-label">Name</span>
              <span className="acc-setting-val">{user.displayName || '—'}</span>
            </div>
            <div className="acc-setting-row">
              <span className="acc-setting-label">Email</span>
              <span className="acc-setting-val">{user.email}</span>
            </div>
            <div className="acc-setting-row">
              <span className="acc-setting-label">Member since</span>
              <span className="acc-setting-val">2025</span>
            </div>
            <div className="acc-setting-row">
              <span className="acc-setting-label">Status</span>
              <span className="acc-badge">Inner Circle ✦</span>
            </div>
          </div>
          <button onClick={handleLogout} className="acc-logout-btn">LOGOUT</button>
        </div>
      </div>
    </main>
  )
}
