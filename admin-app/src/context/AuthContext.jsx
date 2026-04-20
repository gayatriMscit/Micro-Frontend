import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Check if user is already authenticated (from localStorage)
    const storedAuth = localStorage.getItem('adminAuth')
    if (storedAuth === 'true') {
      setIsAuthenticated(true)
      setUser({ name: 'Admin User', role: 'administrator' })
    }
  }, [])

  const login = (username, password) => {
    // Simulate authentication
    if (username === 'admin' && password === 'admin123') {
      setIsAuthenticated(true)
      setUser({ name: 'Admin User', role: 'administrator' })
      localStorage.setItem('adminAuth', 'true')
      return { success: true }
    }
    return { success: false, error: 'Invalid credentials' }
  }

  const logout = () => {
    setIsAuthenticated(false)
    setUser(null)
    localStorage.removeItem('adminAuth')
  }

  const value = {
    isAuthenticated,
    user,
    login,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
