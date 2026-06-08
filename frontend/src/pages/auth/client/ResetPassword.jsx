import React, { useState } from 'react'
import { Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react'
import { useParams, useNavigate } from 'react-router-dom'
import apiClient from '../../../api/apiClient'

export default function ClientResetPassword() {
  const { token } = useParams()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [password, setPassword] = useState('')
  const [passwordConfirm, setPasswordConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (password !== passwordConfirm) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }

    setLoading(true)
    try {
      await apiClient.post('/auth/reset-password', {
        token,
        password,
        password_confirmation: passwordConfirm,
      })
      setSuccess(true)
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to reset password'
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
          <h1 className="text-3xl font-bold text-[#5cb895] mb-2">Reset Password</h1>
          <p className="text-gray-600 text-sm mb-6">Enter your new password below</p>

          {success ? (
            <div className="space-y-4">
              <div className="bg-green-100 text-green-700 text-sm p-4 rounded-lg">
                ✓ Your password has been reset successfully
              </div>
              <button
                onClick={() => navigate('/client-login')}
                className="w-full bg-[#5cb895] hover:bg-[#4ba382] text-white font-semibold py-3 rounded-full transition-colors"
              >
                Go to Login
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

              {/* New Password */}
              <div className="relative">
                <label className="block text-gray-700 text-sm font-medium mb-1.5">New Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 top-8">
                    <Lock size={18} />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter new password"
                    className="w-full bg-white border border-gray-300 text-gray-800 rounded-xl py-3 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-[#5cb895] focus:border-transparent transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 top-8"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">At least 8 characters</p>
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <label className="block text-gray-700 text-sm font-medium mb-1.5">Confirm Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 top-8">
                    <Lock size={18} />
                  </span>
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    value={passwordConfirm}
                    onChange={(e) => setPasswordConfirm(e.target.value)}
                    placeholder="Confirm password"
                    className="w-full bg-white border border-gray-300 text-gray-800 rounded-xl py-3 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-[#5cb895] focus:border-transparent transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 top-8"
                  >
                    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#5cb895] hover:bg-[#4ba382] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-full transition-colors mt-6"
              >
                {loading ? 'Resetting...' : 'Reset Password'}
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
