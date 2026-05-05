import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { products, formatPrice } from '../data/products'
import { useCart } from '../context/AppContext'
import ProductCard from '../components/ProductCard'
import './ProductDetail.css'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find(p => p.id === id)
  const { addItem } = useCart()
  const [selectedSize, setSelectedSize] = useState('')
  const [added, setAdded] = useState(false)
  const [error, setError] = useState('')

  if (!product) return (
    <main className="pd-notfound">
      <h1>Product not found</h1>
      <Link to="/shop" className="pd-back-btn">← Back to Shop</Link>
    </main>
  )

  const related = products.filter(p => p.id !== id && (p.brand === product.brand || p.category === product.category)).slice(0, 3)

  const handleAdd = () => {
    if (!selectedSize) { setError('Please select a size'); return }
    setError('')
    addItem(product, selectedSize)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <main className="pd-page">
      <Link to={-1} className="pd-breadcrumb">← Back</Link>

      <div className="pd-layout">
        {/* Image */}
        <div className="pd-img-col">
          <div className="pd-img-wrap glass-panel">
            <img src={product.image} alt={product.name} className="pd-img" />
          </div>
        </div>

        {/* Info */}
        <div className="pd-info-col">
          <span className="pd-brand-pill">{product.brand}</span>
          <h1 className="pd-name">{product.name}</h1>
          <p className="pd-price">{formatPrice(product.price)}</p>
          <p className="pd-desc">{product.description}</p>

          {/* Sizes */}
          <div className="pd-sizes">
            <p className="pd-sizes-label">SELECT SIZE</p>
            <div className="pd-sizes-grid">
              {product.sizes.map(s => (
                <button
                  key={s}
                  className={`pd-size-btn ${selectedSize === s ? 'selected' : ''}`}
                  onClick={() => { setSelectedSize(s); setError('') }}
                >
                  {s}
                </button>
              ))}
            </div>
            {error && <p className="pd-error">{error}</p>}
          </div>

          {/* Add to cart */}
          <button className={`pd-add-btn ${added ? 'added' : ''}`} onClick={handleAdd}>
            {added ? '✓ ADDED TO BAG' : 'ADD TO BAG'}
          </button>
          <p className="pd-stock-note">
            {product.stock <= 3 ? `⚡ Only ${product.stock} left in stock` : `✓ In stock`}
          </p>

          {/* Perks */}
          <div className="pd-perks">
            {['Free shipping on orders', 'Easy 30-day returns', 'Authenticity guaranteed'].map(p => (
              <div key={p} className="pd-perk"><span>✦</span> {p}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="pd-related">
          <h2 className="pd-related-title">YOU MIGHT ALSO LIKE</h2>
          <div className="pd-related-grid">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>
      )}
    </main>
  )
}
