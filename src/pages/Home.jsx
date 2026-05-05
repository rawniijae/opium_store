import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import './Home.css'

export default function Home() {
  const modelRef = useRef(null)

  // Parallax on hero model
  useEffect(() => {
    const onScroll = () => {
      if (modelRef.current) {
        modelRef.current.style.transform = `translateX(-50%) translateY(-${window.scrollY * 0.35}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Intersection observer for scroll animations
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.scroll-reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const featuredProducts = products.slice(0, 6)

  return (
    <main className="home">
      {/* ── HERO ── */}
      <section className="hero-section" aria-label="Hero">
        <div className="hero-bg-glow" aria-hidden="true" />
        <h1 className="hero-word hero-word-left">OPIUM</h1>
        <h1 className="hero-word hero-word-right" aria-hidden="true">DRIP</h1>
        <div className="hero-model-wrap" ref={modelRef}>
          <img src="/images/hero_model.png" alt="Model in Chrome Hearts streetwear" className="hero-model-img" />
        </div>
        <div className="hero-card-left glass-card hero-card-animate-l">
          <span className="hero-icon">✦</span>
          <p className="hero-tagline">Clothes without excess.<br />Only drip.</p>
          <p className="hero-sub">Curated luxury streetwear. Members-only drops.</p>
        </div>
        <div className="hero-card-right glass-card hero-card-animate-r">
          <div className="drop-badge">2025 DROP</div>
          <img src="/images/product_chrome_denim.png" alt="Chrome Hearts Denim" className="hero-prod-img" loading="lazy" />
          <div className="hero-prod-bottom">
            <p className="hero-prod-name">Chrome Hearts Denim</p>
            <Link to="/product/ch-denim-jacket" className="hero-cta">View ↗</Link>
          </div>
        </div>
        <div className="scroll-indicator" aria-label="Scroll down">
          <span>SCROLL</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <section className="marquee-section" aria-label="Brand strip">
        {[1, -1].map(dir => (
          <div className="marquee-row" key={dir}>
            <div className={`marquee-track ${dir === 1 ? 'marquee-left' : 'marquee-right'}`}>
              {Array(2).fill(['· FREE DELIVERY', '· CHROME HEARTS', '· PRADA', '· BALENCIAGA', '· NEW DROP 2025', '· OPIUM EXCLUSIVES', '· MEMBERS ONLY', '· WORLDWIDE SHIPPING']).flat().map((t, i) => (
                <span className="marquee-item" key={i}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* ── FEATURED DROPS ── */}
      <section className="drops-section" id="drops" aria-labelledby="dropsTitle">
        <div className="drops-header scroll-reveal">
          <h2 className="drops-title" id="dropsTitle">NEW DROPS</h2>
          <p className="drops-sub">Chrome Hearts · Prada · Balenciaga — Exclusive Releases</p>
        </div>
        <div className="products-grid">
          {featuredProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
        <div className="drops-cta-wrap scroll-reveal">
          <Link to="/shop" className="drops-cta-btn">VIEW ALL DROPS</Link>
        </div>
      </section>

      {/* ── EDITORIAL SPLIT ── */}
      <section className="editorial-section scroll-reveal" aria-label="Editorial">
        <Link to="/men" className="editorial-panel editorial-him">
          <img src="/images/editorial_male.png" alt="Men's editorial — Chrome Hearts look" loading="lazy" className="ed-img" />
          <div className="ed-overlay">
            <span className="ed-label chrome-text">HIM</span>
            <span className="ed-cta">SHOP MEN ↗</span>
          </div>
        </Link>
        <Link to="/women" className="editorial-panel editorial-her">
          <img src="/images/editorial_female.png" alt="Women's editorial — Prada look" loading="lazy" className="ed-img" />
          <div className="ed-overlay">
            <span className="ed-label chrome-text">HER</span>
            <span className="ed-cta">SHOP WOMEN ↗</span>
          </div>
        </Link>
      </section>

      {/* ── FEATURES ── */}
      <section className="features-section" aria-label="Features">
        {[
          { icon: '🌍', label: 'Global Shipping' },
          { icon: '🚚', label: 'Free Delivery' },
          { icon: '✦', label: 'Members Only Drops' },
          { icon: '↩', label: 'Easy Returns' },
        ].map((f, i) => (
          <div key={f.label} className="feature-pill glass-card scroll-reveal" style={{ animationDelay: `${i * 0.12}s` }}>
            <span className="feat-icon">{f.icon}</span> {f.label}
          </div>
        ))}
      </section>
    </main>
  )
}
