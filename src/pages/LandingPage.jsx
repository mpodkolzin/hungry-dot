import React from 'react'
import { Button } from '../components/ui'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-synthwave-gradient relative overflow-hidden">
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 bg-cyber-grid"></div>
      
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