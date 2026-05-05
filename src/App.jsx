import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import Home from './pages/Home'
import ShopPage from './pages/ShopPage'
import ProductDetail from './pages/ProductDetail'
import Login from './pages/Login'
import Account from './pages/Account'
import Cart from './pages/Cart'
import { CartProvider, AuthProvider } from './context/AppContext'

function BackgroundText() {
  const location = useLocation()
  const text = location.pathname === '/' ? 'OPIUM DRIP' : 'COLLECTION'
  
  return (
    <div className="bg-text-container" aria-hidden="true">
      <div className="bg-text-stroke">{text}</div>
    </div>
  )
}

function PageWrapper() {
  const location = useLocation()
  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<ShopPage category="all" title="ALL DROPS" />} />
      <Route path="/men" element={<ShopPage category="men" title="MEN" />} />
      <Route path="/women" element={<ShopPage category="women" title="WOMEN" />} />
      <Route path="/drops" element={<ShopPage category="all" title="NEW DROPS" />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/account" element={<Account />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

function AboutPage() {
  return (
    <main style={{padding:'120px 40px 80px',maxWidth:'800px',margin:'0 auto',position:'relative',zIndex:1}}>
      <h1 style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:'clamp(36px,6vw,64px)',fontWeight:700,marginBottom:'32px',background:'linear-gradient(180deg,#F0F0F0 0%,#A8A8A8 50%,#FFFFFF 100%)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>ABOUT OPIUM</h1>
      <p style={{color:'rgba(255,255,255,0.6)',fontSize:'16px',lineHeight:'1.8',marginBottom:'24px'}}>OPIUM is a curated luxury streetwear destination built for those who understand the language of premium fashion. We source, authenticate, and deliver the world's most coveted pieces — Chrome Hearts, Prada, Balenciaga, and beyond.</p>
      <p style={{color:'rgba(255,255,255,0.6)',fontSize:'16px',lineHeight:'1.8',marginBottom:'24px'}}>No excess. No noise. Only drip.</p>
      <p style={{color:'rgba(255,255,255,0.4)',fontSize:'14px',lineHeight:'1.7'}}>Every piece is 100% authentic. Every drop is exclusive. Every member is part of the inner circle.</p>
    </main>
  )
}

function NotFound() {
  return (
    <main style={{padding:'140px 40px',textAlign:'center',position:'relative',zIndex:1}}>
      <h1 style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:'64px',fontWeight:700,opacity:.3,marginBottom:'16px'}}>404</h1>
      <p style={{color:'rgba(255,255,255,0.4)',marginBottom:'32px'}}>This page doesn't exist.</p>
      <a href="/" style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:'12px',letterSpacing:'.15em',border:'1px solid rgba(255,255,255,0.2)',color:'#fff',padding:'12px 28px',borderRadius:'100px',textDecoration:'none'}}>GO HOME</a>
    </main>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="app">
          <CustomCursor />
          {/* Background Elements */}
          <div className="bg-elements" aria-hidden="true">
            <BackgroundText />
            <div className="orbs-container">
              <div className="orb orb-violet" />
              <div className="orb orb-purple" />
              <div className="orb orb-midnight" />
              <div className="orb orb-rose" />
            </div>
          </div>
          
          <Navbar />
          <PageWrapper />
          <Footer />
        </div>
      </CartProvider>
    </AuthProvider>
  )
}
