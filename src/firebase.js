// Firebase configuration
// To use real auth: go to https://console.firebase.google.com
// Create a project → Add Web App → copy config here
// Enable Email/Password in Authentication → Sign-in methods

import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getAnalytics } from 'firebase/analytics'

const firebaseConfig = {
  apiKey: "AIzaSyBCzwIBzPmFe2JXdMkUo7VAIkrZDw4rr94",
  authDomain: "drip-storage.firebaseapp.com",
  projectId: "drip-storage",
  storageBucket: "drip-storage.firebasestorage.app",
  messagingSenderId: "1050092913978",
  appId: "1:1050092913978:web:00471dd377344a15d97c03",
  measurementId: "G-7TTKJH5FBS"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null
export default app
