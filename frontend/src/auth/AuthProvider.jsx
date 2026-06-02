import { useState, useEffect, createContext } from 'react'
import apiClient from '../api/apiClient'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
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
      const { data } = await apiClient.post('/auth/login', credentials)
      const { token, user: userData } = data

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
      const { data: response } = await apiClient.post('/auth/register', data)
      const { token, user: userData } = response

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
