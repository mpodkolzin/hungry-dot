// src/pages/AuthPage.jsx
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LoginForm, SignupForm } from '../components/auth'
import { useAuth } from '../hooks/useAuth'

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const { user, loading } = useAuth()
  const navigate = useNavigate()

  // Redirect to dashboard if user is already authenticated
  useEffect(() => {
    if (user && !loading) {
      console.log('User authenticated, redirecting to dashboard...')
      navigate('/dashboard', { replace: true })
    }
  }, [user, loading, navigate])

  // Show loading while checking auth state
  if (loading) {
    return (
      <div className="min-h-screen bg-synthwave-gradient relative overflow-hidden flex items-center justify-center">
        {/* Clean grid overlay for loading state */}
        <div className="absolute inset-0 bg-cyber-grid"></div>
        <div className="text-center relative z-10">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neon-cyan mx-auto spinner-neon"></div>
          <p className="mt-4 text-gray-300 font-mono">AUTHENTICATING...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-synthwave-gradient relative overflow-hidden flex items-center justify-center px-4">
      {/* Clean grid overlay */}
      <div className="absolute inset-0 bg-cyber-grid"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-30 animate-scan-line"></div>
      </div>
      
      <div className="max-w-md w-full card-neon backdrop-blur-sm relative z-10">
        <div className="text-center mb-6">
          <div className="text-neon font-cyber text-2xl tracking-wider mb-2 glitch" data-text="PARTICLELAB">
            PARTICLELAB
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-neon-cyan to-transparent mb-4"></div>
        </div>
        
        {isLogin ? (
          <LoginForm onToggleMode={() => setIsLogin(false)} />
        ) : (
          <SignupForm onToggleMode={() => setIsLogin(true)} />
        )}
      </div>
    </div>
  )
}