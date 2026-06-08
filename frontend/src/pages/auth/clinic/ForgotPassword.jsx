import React, { useState } from 'react'
import { Mail, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import apiClient from '../../../api/apiClient'

export default function ClinicForgotPassword() {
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
      await apiClient.post('/auth/clinic/forgot-password', { email })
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
    <div className="min-h-screen flex items-center justify-center bg-gray-200 p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        {/* Header */}
        <h1 className="text-4xl font-bold text-blue-500 text-center mb-2">Forgot Password?</h1>
        <p className="text-gray-500 text-sm text-center mb-8">Enter your email to receive reset instructions</p>

        {success ? (
          <div className="space-y-4">
            <div className="bg-green-100 text-green-700 text-sm p-4 rounded-lg">
              ✓ Check your email for password reset instructions
            </div>
            <button
              onClick={() => navigate('/clinic-login')}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-full transition-colors"
            >
              Back to Login
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Error Message */}
            {error && (
              <div className="bg-red-100 text-red-600 text-sm p-3 rounded-lg">
                {error}
              </div>
            )}

            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-blue-50"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-full transition-colors"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>

            {/* Back to Login */}
            <button
              type="button"
              onClick={() => navigate('/clinic-login')}
              className="w-full flex items-center justify-center gap-2 text-blue-500 hover:text-blue-600 font-medium py-2 transition-colors"
            >
              <ArrowLeft size={18} />
              Back to Login
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
