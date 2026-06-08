import React, { useState } from 'react'
import { Mail, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import apiClient from '../../../api/apiClient'

export default function ClientForgotPassword() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await apiClient.post('/auth/forgot-password', { email })
      setSuccess(true)
      setEmail('')
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to send reset email'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#eef3f9] font-sans">
      {/* Navigation Bar */}
      <nav className="bg-[#5cb895] text-white px-6 py-4 flex justify-between items-center shadow-md">
        <div className="text-xl font-semibold tracking-wide">VetCare</div>
        <div className="flex gap-6 font-medium">
          <a href="/" className="hover:text-emerald-100 transition-colors">Home</a>
          <a href="/client-login" className="hover:text-emerald-100 transition-colors">Login</a>
          <a href="/client-register" className="hover:text-emerald-100 transition-colors">Register</a>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-lg text-center">
          {/* Header */}
          <h1 className="text-3xl font-bold text-[#5cb895] mb-2">Forgot Password?</h1>
          <p className="text-gray-600 text-sm mb-6">Enter your email address and we'll send you a link to reset your password.</p>

          {success ? (
            <div className="space-y-4">
              <div className="bg-green-100 text-green-700 text-sm p-4 rounded-lg">
                ✓ Check your email for password reset instructions
              </div>
              <button
                onClick={() => navigate('/client-login')}
                className="w-full bg-[#5cb895] hover:bg-[#4ba382] text-white font-semibold py-3 rounded-full transition-colors"
              >
                Back to Login
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {/* Error Message */}
              {error && (
                <div className="bg-red-100 text-red-600 text-sm p-3 rounded-lg">
                  {error}
                </div>
              )}

              {/* Email Input */}
              <div className="relative">
                <label className="block text-gray-700 text-sm font-medium mb-1.5">Email Address</label>
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 top-8">
                  <Mail size={18} />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-white border border-gray-300 text-gray-800 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-[#5cb895] focus:border-transparent transition-all"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#5cb895] hover:bg-[#4ba382] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-full transition-colors"
              >
                {loading ? 'Sending...' : 'Send Reset Link'}
              </button>

              {/* Back to Login */}
              <button
                type="button"
                onClick={() => navigate('/client-login')}
                className="w-full flex items-center justify-center gap-2 text-[#5cb895] hover:text-[#4ba382] font-medium py-2 transition-colors"
              >
                <ArrowLeft size={18} />
                Back to Login
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
