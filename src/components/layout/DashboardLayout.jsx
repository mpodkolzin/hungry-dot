import React from 'react'
import { Outlet } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { Button } from '../ui'

export default function DashboardLayout() {
  const { user, signOut } = useAuth()

  const handleSignOut = async () => {
    console.log('Signing out...')
    await signOut()
    // The redirect will be handled by the auth state change
  }

  return (
    <div className="w-full min-h-screen bg-dark-bg flex flex-col">
      {/* Header with user info and sign out */}
      <header className="w-full border-b border-dark-border bg-dark-surface flex-shrink-0">
        <div className="w-full px-8 py-4 flex justify-between items-center gap-8">
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-bold text-neon-cyan font-cyber tracking-wider">CONTROL PANEL</h1>
            <p className="text-gray-400 font-mono text-sm truncate">Systems online • User: {user?.email}</p>
          </div>
          <div className="flex-shrink-0">
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleSignOut}
              className="font-mono tracking-wider"
            >
              LOGOUT
            </Button>
          </div>
        </div>
      </header>

      {/* Main content - takes full remaining height and width */}
      <div className="w-full flex-1 bg-cyber-grid">
        <div className="w-full h-full p-8">
          <div className="w-full h-px bg-gradient-to-r from-neon-cyan via-neon-pink to-neon-purple mb-8"></div>
          
          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-neon-cyan font-cyber tracking-wider mb-4">QUICK ACTIONS</h2>
            <div className="flex space-x-4">
              <Button
                variant="primary"
                onClick={() => window.location.href = '/simulation'}
                className="font-cyber tracking-wider"
              >
                🚀 LAUNCH PARTICLE SIM
              </Button>
              <Button
                variant="secondary"
                onClick={() => alert('Coming soon!')}
                className="font-cyber tracking-wider"
              >
                📊 VIEW ANALYTICS
              </Button>
            </div>
          </div>
          
          <div className="w-full h-full">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}