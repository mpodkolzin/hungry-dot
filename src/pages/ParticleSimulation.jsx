import React, { useEffect, useRef, useState } from 'react'
import { Engine, Scene, FreeCamera, Vector3, HemisphericLight, ParticleSystem, Texture, Color4, Animation } from '@babylonjs/core'
import { Button } from '../components/ui'

const ParticleSimulation = () => {
  const canvasRef = useRef(null)
  const engineRef = useRef(null)
  const sceneRef = useRef(null)
  const particleSystemRef = useRef(null)
  
  const [isRunning, setIsRunning] = useState(false)
  const [particleCount, setParticleCount] = useState(5000)
  const [emissionRate, setEmissionRate] = useState(100)
  const [gravity, setGravity] = useState(-9.81)
  const [performanceStats, setPerformanceStats] = useState({ fps: 0, particles: 0 })

  useEffect(() => {
    if (canvasRef.current) {
      initializeBabylon()
    }

    return () => {
      cleanup()
    }
  }, [])

  const initializeBabylon = () => {
    // Create engine
    const engine = new Engine(canvasRef.current, true, {
      preserveDrawingBuffer: true,
      stencil: true,
      antialias: true
    })
    engineRef.current = engine

    // Create scene
    const scene = new Scene(engine)
    scene.clearColor = new Color4(0.05, 0.05, 0.1, 1.0) // Dark space background
    sceneRef.current = scene

    // Create camera
    const camera = new FreeCamera("camera1", new Vector3(0, 5, -10), scene)
    camera.setTarget(Vector3.Zero())
    camera.attachControls(canvasRef.current, true)

    // Create light
    const light = new HemisphericLight("light1", new Vector3(0, 1, 0), scene)
    light.intensity = 0.7

    // Create particle system
    createParticleSystem(scene)

    // Start render loop
    engine.runRenderLoop(() => {
      scene.render()
      
      // Update performance stats
      setPerformanceStats({
        fps: Math.round(engine.getFps()),
        particles: particleSystemRef.current ? particleSystemRef.current.getActiveCount() : 0
      })
    })

    // Handle window resize
    window.addEventListener('resize', () => {
      engine.resize()
    })
  }

  const createParticleSystem = (scene) => {
    try {
      // Create particle system
      const particleSystem = new ParticleSystem("particles", particleCount, scene)
      particleSystemRef.current = particleSystem

      // Create simple white texture procedurally (no external file needed)
      const particleTexture = new Texture(null, scene)
      particleSystem.particleTexture = particleTexture

      // Position where particles are emitted from
      particleSystem.emitter = Vector3.Zero()

      // Colors of all particles
      particleSystem.color1 = new Color4(1.0, 0.2, 0.6, 1.0) // Neon pink
      particleSystem.color2 = new Color4(0.0, 0.7, 1.0, 1.0) // Neon cyan
      particleSystem.colorDead = new Color4(0.5, 0.0, 1.0, 0.0) // Purple fade

      // Size
      particleSystem.minSize = 0.1
      particleSystem.maxSize = 0.5

      // Life time of each particle (random between...)
      particleSystem.minLifeTime = 1.0
      particleSystem.maxLifeTime = 3.0

      // Emission rate
      particleSystem.emitRate = emissionRate

      // Blend mode
      particleSystem.blendMode = ParticleSystem.BLENDMODE_ONEONE

      // Set the gravity of all particles
      particleSystem.gravity = new Vector3(0, gravity, 0)

      // Direction of each particle after it has been emitted
      particleSystem.direction1 = new Vector3(-2, 8, -2)
      particleSystem.direction2 = new Vector3(2, 8, 2)

      // Angular speed, in radians
      particleSystem.minAngularSpeed = 0
      particleSystem.maxAngularSpeed = Math.PI

      // Speed
      particleSystem.minEmitPower = 1
      particleSystem.maxEmitPower = 3

      // Update speed
      particleSystem.updateSpeed = 0.025

      console.log('Particle system created successfully!')
      return particleSystem
      
    } catch (error) {
      console.error('Error creating particle system:', error)
      return null
    }
  }

  const startSimulation = () => {
    if (particleSystemRef.current) {
      particleSystemRef.current.start()
      setIsRunning(true)
    }
  }

  const stopSimulation = () => {
    if (particleSystemRef.current) {
      particleSystemRef.current.stop()
      setIsRunning(false)
    }
  }

  const resetSimulation = () => {
    if (particleSystemRef.current) {
      particleSystemRef.current.reset()
      setIsRunning(false)
    }
  }

  const updateParticleCount = (newCount) => {
    setParticleCount(newCount)
    if (particleSystemRef.current) {
      particleSystemRef.current.capacity = newCount
    }
  }

  const updateEmissionRate = (newRate) => {
    setEmissionRate(newRate)
    if (particleSystemRef.current) {
      particleSystemRef.current.emitRate = newRate
    }
  }

  const updateGravity = (newGravity) => {
    setGravity(newGravity)
    if (particleSystemRef.current) {
      particleSystemRef.current.gravity = new Vector3(0, newGravity, 0)
    }
  }

  const cleanup = () => {
    if (engineRef.current) {
      engineRef.current.dispose()
    }
  }

  return (
    <div className="w-full h-screen bg-dark-bg flex">
      {/* Control Panel */}
      <div className="w-80 bg-dark-surface border-r border-dark-border p-6 flex flex-col">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-neon-cyan font-cyber tracking-wider mb-2">
            PARTICLE CONTROL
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
              PARTICLE COUNT: {particleCount}
            </label>
            <input
              type="range"
              min="1000"
              max="50000"
              step="1000"
              value={particleCount}
              onChange={(e) => updateParticleCount(parseInt(e.target.value))}
              className="w-full h-2 bg-dark-bg rounded-none appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #ff2a6d 0%, #01b9ff ${(particleCount / 50000) * 100}%, #2a2a3e ${(particleCount / 50000) * 100}%, #2a2a3e 100%)`
              }}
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
              max="1000"
              step="10"
              value={emissionRate}
              onChange={(e) => updateEmissionRate(parseInt(e.target.value))}
              className="w-full h-2 bg-dark-bg rounded-none appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #ff2a6d 0%, #01b9ff ${(emissionRate / 1000) * 100}%, #2a2a3e ${(emissionRate / 1000) * 100}%, #2a2a3e 100%)`
              }}
            />
          </div>

          {/* Gravity */}
          <div>
            <label className="block text-neon-purple font-mono text-sm mb-2">
              GRAVITY: {gravity}
            </label>
            <input
              type="range"
              min="-20"
              max="5"
              step="0.5"
              value={gravity}
              onChange={(e) => updateGravity(parseFloat(e.target.value))}
              className="w-full h-2 bg-dark-bg rounded-none appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #ff2a6d 0%, #01b9ff ${((gravity + 20) / 25) * 100}%, #2a2a3e ${((gravity + 20) / 25) * 100}%, #2a2a3e 100%)`
              }}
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
            onClick={() => console.log('WASM optimization coming soon!')}
          >
            ENABLE WASM [SOON]
          </Button>
        </div>
      </div>

      {/* 3D Canvas */}
      <div className="flex-1 relative">
        <canvas
          ref={canvasRef}
          className="w-full h-full bg-dark-bg"
          style={{ outline: 'none' }}
        />
        
        {/* Canvas Overlay Info */}
        <div className="absolute top-4 right-4 bg-dark-surface/80 backdrop-blur-sm border border-neon-cyan/30 p-4">
          <div className="font-mono text-sm space-y-1">
            <div className="text-neon-cyan">BABYLON.JS RENDERER</div>
            <div className="text-gray-400">Mouse: Orbit Camera</div>
            <div className="text-gray-400">Scroll: Zoom In/Out</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ParticleSimulation