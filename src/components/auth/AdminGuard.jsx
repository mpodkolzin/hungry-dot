import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { ROUTES } from '../../lib/constants'

const AdminGuard = ({ children }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-synthwave-gradient relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-cyber-grid"></div>
        <div className="text-center relative z-10">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-red-400 font-mono">VERIFYING ADMIN ACCESS...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to={ROUTES.AUTH} replace />
  }

  console.log(user.user_metadata.role);
  // Check if user has admin role
  const isAdmin = user?.user_metadata?.role === 'admin' || 
                  user?.app_metadata?.role === 'admin' ||
                  user?.email === 'admin@particlelab.com' // Fallback for testing

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-synthwave-gradient relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-cyber-grid"></div>
        <div className="text-center relative z-10">
          <div className="card-neon max-w-md">
            <div className="text-red-400 text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-red-400 font-cyber tracking-wider mb-4">
              ACCESS DENIED
            </h2>
            <p className="text-gray-300 font-mono mb-6">
              Administrator privileges required for this section.
            </p>
            <button 
              onClick={() => window.location.href = '/dashboard'}
              className="bg-transparent border border-neon-cyan text-neon-cyan px-4 py-2 font-mono tracking-wider hover:bg-neon-cyan hover:text-dark-bg transition-all duration-200"
            >
              RETURN TO DASHBOARD
            </button>
          </div>
        </div>
      </div>
    )
  }

  return children
}

export default AdminGuard