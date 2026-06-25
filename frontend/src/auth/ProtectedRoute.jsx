import { Navigate } from 'react-router-dom'
// Comme ils sont dans le même dossier, l'importation relative s'écrit ainsi :
import { useAuth } from './AuthProvider' 

export default function ProtectedRoute({ children, requiredRole = null }) {
  const { isAuthenticated, user, loading } = useAuth()

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen bg-slate-50">Loading...</div>
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}
