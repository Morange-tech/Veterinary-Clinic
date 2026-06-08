import { useState, useEffect } from 'react';
import { Mail, Lock, ChevronDown, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../auth/useAuth';

export default function ClinicLogin() {
  const [form, setForm] = useState({ center: '', username: '', password: '' });
  const { login, loading, error: authError } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  useEffect(() => {
    if (authError) setError(authError);
  }, [authError]);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.center) {
      setError('Please select a veterinary center.');
      return;
    }
    try {
      const user = await login({ 
        username: form.username, 
        password: form.password, 
        clinicId: form.center,
        role: 'clinic'
      });
      if (user?.role !== 'clinic') {
        setError('You do not have clinic access.');
        return;
      }
      navigate('/clinic-dashboard');
    } catch (err) {
      // Error handled by context
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        {/* Title */}
        <h1 className="text-4xl font-bold text-blue-500 text-center mb-2">Vet Center Login</h1>
        <p className="text-gray-500 text-sm text-center mb-8">Manage your veterinary clinic</p>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 text-red-600 text-sm py-3 px-4 rounded-lg mb-6 flex items-center gap-2 border border-red-300">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Select Veterinary Center */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Veterinary Center</label>
            <div className="relative">
              <select
                name="center"
                value={form.center}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-600 appearance-none focus:outline-none focus:border-blue-500 bg-white cursor-pointer"
              >
                <option value="">Select Veterinary Center</option>
                <option value="center1">Pet Care Clinic - Douala</option>
                <option value="center2">Animal Health Center - Yaoundé</option>
                <option value="center3">Veterinary Services - Bafoussam</option>
              </select>
              <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Username or Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Username or Email</label>
            <div className="relative">
              <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Enter your username or email"
                required
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-blue-50"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">You may log in using your username or registered email.</p>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••"
                required
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-blue-50"
              />
            </div>
          </div>
          {/* Forgot Password Link */}
          <div className="text-right">
            <a href="/clinic/forgot-password" className="text-blue-500 text-sm hover:underline font-medium">
              Forgot password?
            </a>
          </div>
          {/* Error Message */}
          {error && (
            <div className="bg-red-100 text-red-600 text-sm p-3 rounded-lg mb-4 flex items-center gap-2">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-full transition-colors duration-200"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

        </form>
      </div>
    </div>
  );
}
