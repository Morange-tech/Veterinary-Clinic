import { useState, useEffect } from 'react'
import apiClient from '../api/apiClient'
import { AuthContext } from './AuthContext'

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

  const unwrapAuth = (res) => res?.data?.data ?? res?.data ?? res;

  const extractUser = (payload) => {
    const user = payload?.user ?? payload;
    return {
      ...user,
      fullName: user?.fullName ?? user?.name ?? user?.full_name ?? null,
      name: user?.name ?? user?.fullName ?? user?.full_name ?? null,
    };
  };

  const login = async (credentials) => {
    setError(null)
    setLoading(true)
    try {
      const response = await apiClient.post('/auth/login', credentials)
      const payload = unwrapAuth(response);
      const token = payload?.token;
      const userData = extractUser(payload);

      if (!token) throw new Error('No token received from server');

      localStorage.setItem('auth_token', token)
      localStorage.setItem('user', JSON.stringify(userData))
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`

      setUser(userData)
      return userData
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Login failed'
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
      const payload = { ...data };
      if (payload.fullName && !payload.name) {
        payload.name = payload.fullName;
      }
      if (payload.name && !payload.fullName) {
        payload.fullName = payload.name;
      }
      const response = await apiClient.post('/auth/register', payload)
      const result = unwrapAuth(response);
      const token = result?.token;
      const userData = extractUser(result);

      if (!token) throw new Error('No token received from server');

      localStorage.setItem('auth_token', token)
      localStorage.setItem('user', JSON.stringify(userData))
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`

      setUser(userData)
      return userData
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Registration failed'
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
