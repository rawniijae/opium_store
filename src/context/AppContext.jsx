import React, { createContext, useContext, useState, useEffect } from 'react'
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile,
  signOut 
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { auth, db } from '../firebase'

const CartContext = createContext(null)
const AuthContext = createContext(null)

// ── Cart Provider ──────────────────────────────────────────────
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('opium_cart') || '[]') } catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem('opium_cart', JSON.stringify(items))
  }, [items])

  const addItem = (product, size) => {
    setItems(prev => {
      const exists = prev.find(i => i.id === product.id && i.size === size)
      if (exists) return prev.map(i => i.id === product.id && i.size === size ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...product, size, qty: 1 }]
    })
  }

  const removeItem = (id, size) => setItems(prev => prev.filter(i => !(i.id === id && i.size === size)))

  const updateQty = (id, size, qty) => {
    if (qty < 1) return removeItem(id, size)
    setItems(prev => prev.map(i => i.id === id && i.size === size ? { ...i, qty } : i))
  }

  const clearCart = () => setItems([])
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const count = items.reduce((sum, i) => sum + i.qty, 0)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, total, count }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)

// ── Auth Provider (Real Firebase + Firestore Sync) ────────────
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        // Fetch extra data from Firestore if needed
        const userDoc = await getDoc(doc(db, 'users', currentUser.uid))
        const userData = userDoc.exists() ? userDoc.data() : {}
        setUser({ ...currentUser, ...userData })
      } else {
        setUser(null)
      }
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const login = async (email, password) => {
    try {
      const res = await signInWithEmailAndPassword(auth, email, password)
      return res.user
    } catch (error) {
      throw error
    }
  }

  const signup = async (email, password, name) => {
    try {
      // 1. Create the Auth account
      const res = await createUserWithEmailAndPassword(auth, email, password)
      
      // 2. Set the display name in Auth
      await updateProfile(res.user, { displayName: name })
      
      // 3. Create the Database document in Firestore
      await setDoc(doc(db, 'users', res.user.uid), {
        uid: res.user.uid,
        displayName: name,
        email: email,
        createdAt: new Date().toISOString(),
        role: 'member',
        currency: 'INR'
      })

      setUser({ ...res.user, displayName: name })
      return res.user
    } catch (error) {
      throw error
    }
  }

  const logout = () => signOut(auth)

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)


