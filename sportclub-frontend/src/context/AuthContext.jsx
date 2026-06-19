import { createContext, useContext, useState } from 'react'
import * as authService from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token') || null)
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user') || 'null')
    } catch {
      return null
    }
  })

  function persistSession(newToken, newUser) {
    localStorage.setItem('token', newToken)
    localStorage.setItem('user', JSON.stringify(newUser))
    setToken(newToken)
    setUser(newUser)
  }

  async function loginUser(email, password) {
    try {
      const res = await authService.login(email, password)

      // authService.login historically returned different shapes.
      // Normalize to { token, user }.
      let token = null
      let userObj = null

      if (res && res.ok && res.data) {
        token = res.data.token
        userObj = res.data.user
      } else if (res && res.token) {
        token = res.token
        userObj = res.user || res
      } else {
        // authService.login currently returns the user object and already writes token/user to localStorage
        userObj = res
        token = localStorage.getItem('token')
      }

      if (userObj) {
        persistSession(token, userObj)
        return { ok: true, user: userObj }
      }

      return { ok: false, message: 'Correo o contraseña incorrectos.' }
    } catch (error) {
      return { ok: false, message: error.message || 'Error al iniciar sesión.' }
    }
  }

  function updateUserData(updatedFields) {
    const merged = { ...user, ...updatedFields }
    localStorage.setItem('user', JSON.stringify(merged))
    setUser(merged)
    return merged
  }

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken(null)
    setUser(null)
  }

  const value = { token, user, loginUser, updateUserData, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return ctx
}
