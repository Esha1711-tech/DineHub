import { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('dinehub_user')
    return saved ? JSON.parse(saved) : null
  })
  const [role, setRole] = useState(() => localStorage.getItem('dinehub_role') || null)

  const login = useCallback((userData, userRole) => {
    setUser(userData)
    setRole(userRole)
    localStorage.setItem('dinehub_user', JSON.stringify(userData))
    localStorage.setItem('dinehub_role', userRole)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setRole(null)
    localStorage.removeItem('dinehub_user')
    localStorage.removeItem('dinehub_role')
  }, [])

  return (
    <AuthContext.Provider value={{ user, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}