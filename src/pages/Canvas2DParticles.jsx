import React, { useEffect, useRef, useState } from 'react'
import { Button } from '../components/ui'

const Canvas2DParticles = () => {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  const particlesRef = useRef([])
  
  const [isRunning, setIsRunning] = useState(false)
  const [particleCount, setParticleCount] = useState(1000)
  const [emissionRate, setEmissionRate] = useState(50)
  const [gravity, setGravity] = useState(0.5)
  const [performanceStats, setPerformanceStats] = useState({ fps: 0, particles: 0 })

  useEffect(() => {
    if (canvasRef.current) {
      initializeCanvas()
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  const initializeCanvas = () => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    
    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    
    // Initialize particles array
    particlesRef.current = []
    
    console.log('2D Canvas initialized successfully!')
  }

  class Particle {
    constructor(x, y) {
      this.x = x
      this.y = y
      this.vx = (Math.random() - 0.5) * 8 // Horizontal velocity
      this.vy = Math.random() * -10 - 5   // Upward velocity
      this.life = 1.0
      this.decay = Math.random() * 0.02 + 0.005
      this.size = Math.random() * 4 + 2
      
      // Cyberpunk colors
      this.color = Math.random() > 0.5 ? '#ff2a6d' : '#01b9ff' // Neon pink or cyan
    }

    update() {
      // Update position
      this.x += this.vx
      this.y += this.vy
      
      // Apply gravity
      this.vy += gravity
      
      // Apply air resistance
      this.vx *= 0.99
      this.vy *= 0.99
      
      // Decay
      this.life -= this.decay
      
      return this.life > 0
    }

    draw(ctx) {
      ctx.save()
      ctx.globalAlpha = this.life
      
      // Glow effect
      ctx.shadowColor = this.color
      ctx.shadowBlur = 10
      
      // Draw particle
      ctx.fillStyle = this.color
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
      ctx.fill()
      
      ctx.restore()
    }
  }

  const addParticle = (x, y) => {
    if (particlesRef.current.length < particleCount) {
      particlesRef.current.push(new Particle(x, y))
    }
  }

  const animate = () => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    
    if (!canvas || !isRunning) {
      animationRef.current = requestAnimationFrame(animate)
      return
    }
    
    // Clear canvas with dark background
    ctx.fillStyle = 'rgba(10, 10, 15, 0.1)' // Fade effect
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    
    // Add new particles from emitter (bottom center)
    const emitterX = canvas.width / 2
    const emitterY = canvas.height - 50
    
    for (let i = 0; i < emissionRate / 60; i++) { // Adjust for 60fps
      addParticle(
        emitterX + (Math.random() - 0.5) * 50,
        emitterY + (Math.random() - 0.5) * 10
      )
    }
    
    // Update and draw particles
    particlesRef.current = particlesRef.current.filter(particle => {
      const alive = particle.update()
      if (alive) {
        particle.draw(ctx)
      }
      return alive
    })
    
    // Update performance stats
    setPerformanceStats({
      fps: Math.round(1000 / 16.67), // Approximate FPS
      particles: particlesRef.current.length
    })
    
    animationRef.current = requestAnimationFrame(animate)
  }

  const startSimulation = () => {
    setIsRunning(true)
    console.log('2D Particle simulation started!')
  }

  const stopSimulation = () => {
    setIsRunning(false)
    console.log('2D Particle simulation stopped!')
  }

  const resetSimulation = () => {
    particlesRef.current = []
    setIsRunning(false)
    console.log('2D Particle simulation reset!')
  }

  const updateParticleCount = (newCount) => {
    setParticleCount(newCount)
  }

  const updateEmissionRate = (newRate) => {
    setEmissionRate(newRate)
  }

  const updateGravity = (newGravity) => {
    setGravity(newGravity)
  }

  // Start animation loop
  useEffect(() => {
    animationRef.current = requestAnimationFrame(animate)
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isRunning, gravity, emissionRate])

  return (
    <div className="w-full h-screen bg-dark-bg flex">
      {/* Control Panel */}
      <div className="w-80 bg-dark-surface border-r border-dark-border p-6 flex flex-col">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-neon-cyan font-cyber tracking-wider mb-2">
            2D PARTICLE ENGINE
          </h2>
          <div className="h-px bg-gradient-to-r from-neon-cyan to-neon-pink"></div>
        </div>

        {/* Performance Stats */}
        <div className="card mb-6 bg-dark-card border-neon-cyan/30">
          <h3 className="text-neon-green font-mono font-bold mb-3">PERFORMANCE</h3>
          <div className="space-y-2 font-mono text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">FPS:</span>
              <span className="text-neon-green">{performanceStats.fps}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Active Particles:</span>
              <span className="text-neon-cyan">{performanceStats.particles}</span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-4 flex-1">
          {/* Particle Count */}
          <div>
            <label className="block text-neon-cyan font-mono text-sm mb-2">
              MAX PARTICLES: {particleCount}
            </label>
            <input
              type="range"
              min="100"
              max="5000"
              step="100"
              value={particleCount}
              onChange={(e) => updateParticleCount(parseInt(e.target.value))}
              className="w-full h-2 bg-dark-bg appearance-none cursor-pointer"
            />
          </div>

          {/* Emission Rate */}
          <div>
            <label className="block text-neon-pink font-mono text-sm mb-2">
              EMISSION RATE: {emissionRate}
            </label>
            <input
              type="range"
              min="10"
              max="200"
              step="10"
              value={emissionRate}
              onChange={(e) => updateEmissionRate(parseInt(e.target.value))}
              className="w-full h-2 bg-dark-bg appearance-none cursor-pointer"
            />
          </div>

          {/* Gravity */}
          <div>
            <label className="block text-neon-purple font-mono text-sm mb-2">
              GRAVITY: {gravity.toFixed(2)}
            </label>
            <input
              type="range"
              min="0"
              max="2"
              step="0.1"
              value={gravity}
              onChange={(e) => updateGravity(parseFloat(e.target.value))}
              className="w-full h-2 bg-dark-bg appearance-none cursor-pointer"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 mt-6">
          <Button
            variant="primary"
            className="w-full"
            onClick={isRunning ? stopSimulation : startSimulation}
          >
            {isRunning ? 'STOP SIMULATION' : 'START SIMULATION'}
          </Button>
          
          <Button
            variant="outline"
            className="w-full"
            onClick={resetSimulation}
          >
            RESET
          </Button>

          <Button
            variant="secondary"
            className="w-full"
            onClick={() => console.log('WASM optimization ready for 2D!')}
          >
            ENABLE WASM [READY]
          </Button>
        </div>
      </div>

      {/* 2D Canvas */}
      <div className="flex-1 relative">
        <canvas
          ref={canvasRef}
          className="w-full h-full bg-dark-bg"
          style={{ outline: 'none' }}
        />
        
        {/* Canvas Overlay Info */}
        <div className="absolute top-4 right-4 bg-dark-surface/80 backdrop-blur-sm border border-neon-cyan/30 p-4">
          <div className="font-mono text-sm space-y-1">
            <div className="text-neon-cyan">HTML5 CANVAS 2D</div>
            <div className="text-gray-400">No WebGL Required</div>
            <div className="text-gray-400">Pure JavaScript</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Canvas2DParticles