import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/AppContext'
import { formatPrice } from '../data/products'
import './Cart.css'

export default function Cart() {
  const { items, removeItem, updateQty, total, clearCart } = useCart()

  if (items.length === 0) return (
    <main className="cart-page">
      <h1 className="cart-title">YOUR BAG</h1>
      <div className="cart-empty">
        <p>Your bag is empty.</p>
        <Link to="/shop" className="cart-shop-btn">START SHOPPING</Link>
      </div>
    </main>
  )

  return (
    <main className="cart-page">
      <h1 className="cart-title">YOUR BAG <span className="cart-count">({items.reduce((s,i)=>s+i.qty,0)} items)</span></h1>
      <div className="cart-layout">
        <div className="cart-items">
          {items.map(item => (
            <div key={`${item.id}-${item.size}`} className="cart-item glass-card">
              <img src={item.image} alt={item.name} className="ci-img" />
              <div className="ci-info">
                <p className="ci-brand">{item.brand}</p>
                <p className="ci-name">{item.name}</p>
                <p className="ci-size">Size: {item.size}</p>
                <div className="ci-qty-row">
                  <button className="ci-qty-btn" onClick={() => updateQty(item.id, item.size, item.qty - 1)}>−</button>
                  <span className="ci-qty">{item.qty}</span>
                  <button className="ci-qty-btn" onClick={() => updateQty(item.id, item.size, item.qty + 1)}>+</button>
                </div>
              </div>
              <div className="ci-right">
                <p className="ci-price">{formatPrice(item.price * item.qty)}</p>
                <button className="ci-remove" onClick={() => removeItem(item.id, item.size)}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary glass-card">
          <h2 className="cs-title">ORDER SUMMARY</h2>
          <div className="cs-row"><span>Subtotal</span><span>{formatPrice(total)}</span></div>
          <div className="cs-row"><span>Shipping</span><span className="cs-free">FREE</span></div>
          <div className="cs-divider"/>
          <div className="cs-row cs-total"><span>Total</span><span>{formatPrice(total)}</span></div>
          <button className="cs-checkout-btn">CHECKOUT</button>
          <button className="cs-clear-btn" onClick={clearCart}>Clear Bag</button>
          <Link to="/shop" className="cs-continue">← Continue Shopping</Link>
        </div>
      </div>
    </main>
  )
}
