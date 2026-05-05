import React, { useEffect, useRef, useState } from 'react'
import './CustomCursor.css'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const dotRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const cursor = cursorRef.current
    const dot = dotRef.current
    let mouseX = 0, mouseY = 0
    let cursorX = 0, cursorY = 0

    const moveCursor = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      
      // Instant movement for the center dot
      if (dot) {
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
      }
    }

    const animate = () => {
      // Smooth lag (lerp) for the outer ring
      const lerp = 0.15
      cursorX += (mouseX - cursorX) * lerp
      cursorY += (mouseY - cursorY) * lerp

      if (cursor) {
        cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`
      }
      requestAnimationFrame(animate)
    }

    const handleHover = (e) => {
      const target = e.target
      const isInteractive = 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('.product-card') ||
        target.closest('input') ||
        target.closest('select')
      
      setHovered(!!isInteractive)
    }

    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mouseover', handleHover)
    const animationFrame = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mouseover', handleHover)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <>
      <div 
        ref={cursorRef} 
        className={`custom-cursor-ring ${hovered ? 'hovered' : ''}`} 
      />
      <div ref={dotRef} className="custom-cursor-dot" />
    </>
  )
}
