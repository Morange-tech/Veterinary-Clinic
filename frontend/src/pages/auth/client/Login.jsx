import React, { useState } from 'react';
import { User, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../auth/useAuth';
import image1 from "../../../assets/imag1.jpg"

export default function ClientLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login({ username, password });
      navigate('/dashboard');
    } catch (err) {
      // Error handled by context
    }
  };

  return (
    <div 
      className="min-h-screen flex flex-col bg-cover bg-center bg-no-repeat relative font-sans"
      style={{ 
        backgroundImage: `url(${image1})` 
      }}
    >
      {/* Dark overlay tint to match screenshot opacity */}
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] pointer-events-none"></div>

      {/* Navigation Bar */}
      <nav className="relative z-10 bg-[#5cb895] text-white px-6 py-4 flex justify-between items-center shadow-md">
        <div className="text-xl font-semibold tracking-wide">VetCare</div>
        <div className="flex gap-6 font-medium">
          <Link to="/" className="hover:text-emerald-100 transition-colors">Home</Link>
          <Link to="/login" className="hover:text-emerald-100 transition-colors">Login</Link>
          <Link to="/register" className="hover:text-emerald-100 transition-colors">Register</Link>
        </div>
      </nav>

      {/* Main Login Card Container */}
      <div className="flex-1 flex items-center justify-center p-4 relative z-10">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl text-center">
          
          {/* Header */}
          <h1 className="text-3xl font-bold text-[#5cb895] mb-8">Welcome Back</h1>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5 text-left">
            {/* Username Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <User size={18} />
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-[#eef3f9] text-gray-800 rounded-xl py-3.5 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-[#5cb895] focus:bg-white border border-transparent transition-all"
                placeholder="Username"
                required
              />
            </div>

            {/* Password Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Lock size={18} />
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#eef3f9] text-gray-800 rounded-xl py-3.5 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-[#5cb895] focus:bg-white border border-transparent transition-all"
                placeholder="Password"
                required
              />
            </div>
            {/* Forgot Password Link */}
            <div className="text-right">
              <a href="/forgot-password" className="text-[#5cb895] text-sm hover:underline font-medium">
                Forgot password?
              </a>
            </div>
            {/* Error Message */}
            {error && (
              <div className="bg-red-100 text-red-600 text-sm p-3 rounded-lg">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#5cb895] hover:bg-[#4ba382] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-full mt-2 transition-colors duration-200 shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#5cb895]"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {/* Footer Link */}
          <p className="text-gray-600 text-sm mt-6 font-medium">
            Don't have an account?{' '}
            <Link to="/client-register" className="text-[#5cb895] hover:underline font-semibold ml-1">
              Create Account
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
