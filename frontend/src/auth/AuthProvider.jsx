import { useState, useEffect, createContext, useContext } from 'react'
import apiClient from '../api/apiClient'

const AuthContext = createContext()

// 🟢 CORRECTION : "public" remplacé par "export" pour du vrai JavaScript
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // 🟢 CORRECTION : Lettre parasite "a" supprimée de l'effet
    const token = localStorage.getItem('auth_token')
    const storedUser = localStorage.getItem('user')
    if (token && storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('user')
      }
    }
    setLoading(false)
  }, [])

  const login = async (credentials) => {
    setError(null)
    setLoading(true)
    try {
      const response = await apiClient.post('/auth/login', credentials)
      const token = response.data.data.token
      const userData = response.data.data.user

      localStorage.setItem('auth_token', token)
      localStorage.setItem('user', JSON.stringify(userData))
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`

      setUser(userData)
      return userData
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const register = async (data) => {
    setError(null)
    setLoading(true)
    try {
      console.log("Post send ")
      const response = await apiClient.post('/auth/register', data)
      const token = response.data.data.token
      const userData = response.data.data.user

      localStorage.setItem('auth_token', token)
      localStorage.setItem('user', JSON.stringify(userData))
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`

      setUser(userData)
      return userData
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user')
    delete apiClient.defaults.headers.common['Authorization']
    setUser(null)
  }

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export { AuthContext }
