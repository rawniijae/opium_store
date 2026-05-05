import React from 'react'
import { Link } from 'react-router-dom'
import { formatPrice } from '../data/products'
import './ProductCard.css'

export default function ProductCard({ product, index = 0 }) {
  const isPriceless = product.price === 0
  
  return (
    <Link
      to={`/product/${product.id}`}
      className={`product-card ${product.soldOut ? 'is-sold-out' : ''} ${isPriceless ? 'is-priceless' : ''}`}
      style={{ animationDelay: `${index * 0.08}s` }}
      aria-label={`${product.name} by ${product.brand}, ${formatPrice(product.price)}`}
    >
      <div className="pc-img-wrap">
        <img src={product.image} alt={product.name} loading="lazy" className="pc-img" />
        <div className="pc-overlay">
          <span className="pc-view-btn">
            {isPriceless ? 'VIEW ARCHIVE' : product.soldOut ? 'SOLD OUT' : 'VIEW PRODUCT'}
          </span>
        </div>
        {product.soldOut && <div className="pc-sold-overlay" />}
        {isPriceless && <div className="pc-priceless-badge">ARCHIVE</div>}
        {!product.soldOut && !isPriceless && product.stock <= 3 && <span className="pc-low-stock">Only {product.stock} left</span>}
      </div>
      <div className="pc-info">
        <span className="pc-brand-pill">{product.brand}</span>
        <h3 className="pc-name">{product.name}</h3>
        <p className="pc-price">{formatPrice(product.price)}</p>
      </div>
    </Link>
  )
}
