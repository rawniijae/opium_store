import React, { useState } from 'react'
import ProductCard from '../components/ProductCard'
import { getByCategory, searchProducts } from '../data/products'
import './ShopPage.css'

export default function ShopPage({ category = 'all', title = 'ALL DROPS' }) {
  const [sort, setSort] = useState('default')
  const [query, setQuery] = useState('')

  let items = query.trim().length > 1 ? searchProducts(query) : getByCategory(category)

  if (sort === 'price-asc') items = [...items].sort((a, b) => a.price - b.price)
  else if (sort === 'price-desc') items = [...items].sort((a, b) => b.price - a.price)

  return (
    <main className="shop-page">
      <div className="shop-header">
        <h1 className="shop-title">{title}</h1>
        <p className="shop-count">{items.length} pieces</p>
      </div>

      <div className="shop-toolbar">
        <div className="shop-search-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text" placeholder="Search..."
            value={query} onChange={e => setQuery(e.target.value)}
            className="shop-search-input"
          />
        </div>
        <select className="shop-sort" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="default">Sort: Featured</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
        </select>
      </div>

      {items.length === 0 ? (
        <div className="shop-empty">
          <p>No products found.</p>
        </div>
      ) : (
        <div className="shop-grid">
          {items.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      )}
    </main>
  )
}
