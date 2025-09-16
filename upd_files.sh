# Copy these file contents to replace your existing files:

# src/pages/LandingPage.jsx
cat > src/pages/LandingPage.jsx << 'EOF'
import React from 'react'
import { Button } from '../components/ui'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-synthwave-gradient bg-cyber-grid relative overflow-hidden">
      {/* Animated scan line */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-30 animate-scan-line"></div>
      </div>
      
      {/* Navigation */}
      <nav className="relative z-10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold text-neon font-cyber tracking-wider glitch" data-text="PARTICLELAB">
            PARTICLELAB
          </div>
          <div className="space-x-4">
            <Button variant="ghost" onClick={() => window.location.href = '/auth'}>
              SIGN IN
            </Button>
            <Button variant="primary" onClick={() => window.location.href = '/auth'}>
              GET STARTED
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-6xl font-bold text-gray-100 mb-6 font-cyber tracking-wider">
            QUANTUM PARTICLE
            <span className="block text-neon animate-neon-pulse">SIMULATIONS</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto font-mono">
            Create stunning particle effects and physics simulations in real-time. 
            No desktop software required. Pure browser-based power.
          </p>
          <Button 
            variant="primary" 
            size="lg"
            onClick={() => window.location.href = '/auth'}
            className="animate-neon-pulse"
          >
            INITIALIZE SYSTEM
          </Button>
        </div>

        {/* Features Grid */}
        <div className="max-w-6xl mx-auto mt-20 grid md:grid-cols-3 gap-8">
          <div className="card-neon">
            <div className="text-neon-cyan text-3xl mb-4 font-cyber">⚡</div>
            <h3 className="text-xl font-semibold text-neon-cyan mb-2 font-cyber tracking-wider">GPU ACCELERATED</h3>
            <p className="text-gray-300 font-mono text-sm">Harness WebGL compute shaders for real-time physics with millions of particles.</p>
          </div>
          <div className="card-neon">
            <div className="text-neon-pink text-3xl mb-4 font-cyber">🔗</div>
            <h3 className="text-xl font-semibold text-neon-pink mb-2 font-cyber tracking-wider">REAL-TIME SYNC</h3>
            <p className="text-gray-300 font-mono text-sm">Collaborate on simulations in real-time. Share parameters and see changes instantly.</p>
          </div>
          <div className="card-neon">
            <div className="text-neon-green text-3xl mb-4 font-cyber">📡</div>
            <h3 className="text-xl font-semibold text-neon-green mb-2 font-cyber tracking-wider">EXPORT READY</h3>
            <p className="text-gray-300 font-mono text-sm">Render high-quality videos, images, or export data for external applications.</p>
          </div>
        </div>
      </main>
    </div>
  )
}
EOF

# src/pages/AuthPage.jsx
cat > src/pages/AuthPage.jsx << 'EOF'
import React, { useState } from 'react'
import { LoginForm, SignupForm } from '../components/auth'

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div className="min-h-screen bg-synthwave-gradient bg-cyber-grid flex items-center justify-center px-4 relative overflow-hidden">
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
EOF

# src/components/layout/DashboardLayout.jsx
cat > src/components/layout/DashboardLayout.jsx << 'EOF'
import React from 'react'
import { Outlet } from 'react-router-dom'

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-synthwave-gradient bg-cyber-grid">
      <div className="p-8">
        <h1 className="text-3xl font-bold text-neon-cyan mb-4 font-cyber tracking-wider">CONTROL PANEL</h1>
        <p className="text-gray-400 mb-8 font-mono">Dashboard systems online</p>
        <div className="h-px bg-gradient-to-r from-neon-cyan via-neon-pink to-neon-purple mb-8"></div>
        <Outlet />
      </div>
    </div>
  )
}
EOF

echo "✅ Synthwave theme files created!"
echo "🎨 Your app should now look like it belongs in Tron!"