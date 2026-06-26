import React, { useState } from 'react';
import { User, Mail, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../auth/useAuth';

export default function ClientRegister() {
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("Click")
      await register({ fullName, username, email, password, role: 'client' });
      navigate('/dashboard');
    } catch (err) {
      // Error handled by context
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#eef3f9] font-sans">
      
      {/* Barre de navigation */}
      <nav className="bg-[#5cb895] text-white px-6 py-4 flex justify-between items-center shadow-md">
        <div className="text-xl font-semibold tracking-wide">VetCare</div>
        <div className="flex gap-6 font-medium">
          <Link to="/" className="hover:text-emerald-100 transition-colors">Home</Link>
          <Link to="/login" className="hover:text-emerald-100 transition-colors">Login</Link>
          <Link to="/register" className="hover:text-emerald-100 transition-colors">Register</Link>
        </div>
      </nav>

      {/* Conteneur de la carte d'inscription */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-lg text-center">
          
          {/* Titre */}
          <h1 className="text-3xl font-bold text-[#5cb895] mb-6">Create Account</h1>

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            
            {/* Nom complet */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <User size={18} />
              </span>
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-white border border-gray-300 text-gray-800 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-[#5cb895] focus:border-transparent transition-all"
                required
              />
            </div>

            {/* Nom d'utilisateur (Rempli par défaut) */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <User size={18} />
              </span>
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-[#eef3f9] border border-transparent text-gray-800 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-[#5cb895] transition-all"
                required
              />
            </div>

            {/* Adresse Email */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Mail size={18} />
              </span>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-gray-300 text-gray-800 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-[#5cb895] focus:border-transparent transition-all"
                required
              />
            </div>

            {/* Mot de passe */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Lock size={18} />
              </span>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#eef3f9] border border-transparent text-gray-800 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-[#5cb895] transition-all"
                required
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-100 text-red-600 text-sm p-3 rounded-lg mb-4">
                {error}
              </div>
            )}

            {/* Bouton d'inscription */}
            <button
              
              type="submit"
              disabled={loading}
              className="w-full bg-[#5cb895] hover:bg-[#4ba382] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-full mt-2 transition-colors duration-200 shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#5cb895]"
            >
              {loading ? 'Registering...' : 'Register'}
            </button>
          </form>

          {/* Lien de redirection */}
          <p className="text-gray-600 text-sm mt-6 font-medium">
            Already have an account?{' '}
            <a href="/client-login" className="text-[#5cb895] hover:underline font-semibold ml-1">
              Login
            </a>
          </p>

        </div>
      </div>
    </div>
  );
}
