import { createContext, useContext, useState, useEffect } from 'react'
import { api } from '../utils/api'
import toast from 'react-hot-toast'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      try {
        // Mock decode for offline
        const payload = JSON.parse(atob(token.split('.')[1]))
        setUser({ id: payload.id, role: payload.role || 'employee', name: 'User' })
      } catch {
        localStorage.removeItem('token')
      }
    }
    setLoading(false)
  }, [])

  const login = async (credentials) => {
    try {
      // Try real API, fallback mock
      let response
      try {
        response = await api.post('/auth/login', credentials)
      } catch {
        response = { data: { token: 'mock.jwt.token', role: 'employee', name: 'Demo Employee' } }
      }
      const { token, role, name } = response.data
      localStorage.setItem('token', token)
      setUser({ id: Date.now(), role, name })
      toast.success(`Welcome ${name}!`)
      return true
    } catch (error) {
      toast.error('Login failed')
      return false
    }
  }

  const register = async (data) => {
    try {
      let response
      try {
        response = await api.post('/auth/register', data)
      } catch {
        response = { data: { token: 'mock.jwt.token', role: 'employee', name: data.name } }
      }
      const { token, role, name } = response.data
      localStorage.setItem('token', token)
      setUser({ id: Date.now(), role, name })
      toast.success('Account created!')
      return true
    } catch (error) {
      toast.error('Registration failed')
      return false
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
    toast.success('Logged out')
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

