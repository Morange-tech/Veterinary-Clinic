import React, { useState, useEffect } from 'react';
import { Lock, User, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../auth/useAuth';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading, error: authError } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  useEffect(() => {
    if (authError) setError(authError);
  }, [authError]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = await login({ username, password, role: 'admin' });
      if (user?.role !== 'admin') {
        setError('You do not have admin access.');
        return;
      }
      navigate('/admin-dashboard');
    } catch (err) {
      // Error handled by context
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#5cb895] p-4 font-sans">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-lg text-center">
        
        {/* Header */}
        <h1 className="text-3xl font-bold text-[#2d5a47] mb-1">Admin Login</h1>
        <p className="text-gray-500 text-sm mb-6">Sign in to manage VetCare</p>

        {/* Error Message */}
        {error && (
          <div className="bg-[#fde2e4] text-[#a44a52] text-sm py-3 px-4 rounded-xl mb-6 flex items-center justify-center gap-2 border border-[#fbc4c8]">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="text-left space-y-5">
          {/* Username Input */}
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1.5" htmlFor="username">
              Username
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <User size={18} />
              </span>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-[#eef3f9] text-gray-800 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-[#5cb895] border border-transparent transition-all"
                placeholder="Enter username"
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1.5" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Lock size={18} />
              </span>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#eef3f9] text-gray-800 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-[#5cb895] border border-transparent transition-all"
                placeholder="Enter password"
                required
              />
            </div>
          </div>

          {/* Forgot Password Link */}
          <div className="text-right">
            <a href="/admin/forgot-password" className="text-[#5cb895] text-sm hover:underline font-medium">
              Forgot password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#5cb895] hover:bg-[#4ba382] text-white font-semibold py-3.5 rounded-full mt-2 transition-colors duration-200 shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#5cb895]"
          >
            Login
          </button>
        </form>

      </div>
    </div>
  );
}
