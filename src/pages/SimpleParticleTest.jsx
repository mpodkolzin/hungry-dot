import React, { useEffect, useRef, useState } from 'react'
import { Button } from '../components/ui'

const SimpleParticleTest = () => {
  const canvasRef = useRef(null)
  const engineRef = useRef(null)
  const sceneRef = useRef(null)
  const particleSystemRef = useRef(null)
  
  const [isRunning, setIsRunning] = useState(false)
  const [performanceStats, setPerformanceStats] = useState({ fps: 0, particles: 0 })

  useEffect(() => {
    if (canvasRef.current) {
      initBabylon()
    }

    return () => {
      if (engineRef.current) {
        engineRef.current.dispose()
      }
    }
  }, [])

  const initBabylon = async () => {
    try {
      const BABYLON = await import('@babylonjs/core')
      console.log('Babylon.js loaded successfully')
      
      // Create engine
      const engine = new BABYLON.Engine(canvasRef.current, true)
      engineRef.current = engine
      
      // Create scene
      const scene = new BABYLON.Scene(engine)
      scene.clearColor = new BABYLON.Color4(0.05, 0.05, 0.1, 1.0) // Dark space background
      sceneRef.current = scene
      
      // Create camera
      const camera = new BABYLON.ArcRotateCamera("camera", -Math.PI / 2, Math.PI / 2.5, 15, BABYLON.Vector3.Zero(), scene)
      
      // Attach controls - this should work with ArcRotateCamera
      if (camera.attachControls) {
        camera.attachControls(canvasRef.current)
        console.log('Camera controls attached successfully')
      } else {
        console.log('attachControls not available, using basic camera')
      }
      
      // Create light
      const light = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(0, 1, 0), scene)
      light.intensity = 0.7
      
      // Add a reference sphere at origin to see where particles should emit from
      const sphere = BABYLON.MeshBuilder.CreateSphere("emitter", {diameter: 0.5}, scene)
      const material = new BABYLON.StandardMaterial("emitterMat", scene)
      material.emissiveColor = new BABYLON.Color3(1, 0, 1) // Bright magenta
      sphere.material = material
      console.log('Reference sphere created at origin')
      
      // Create particle system
      createParticleSystem(BABYLON, scene)
      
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
      
      console.log('Babylon.js setup complete!')
      
    } catch (error) {
      console.error('Error in Babylon.js setup:', error)
    }
  }

  const createParticleSystem = (BABYLON, scene) => {
    try {
      // Create particle system
      const particleSystem = new BABYLON.ParticleSystem("particles", 5000, scene)
      particleSystemRef.current = particleSystem
      
      // Position where particles are emitted from
      particleSystem.emitter = BABYLON.Vector3.Zero()
      
      // Colors of all particles
      particleSystem.color1 = new BABYLON.Color4(1.0, 0.2, 0.6, 1.0) // Neon pink
      particleSystem.color2 = new BABYLON.Color4(0.0, 0.7, 1.0, 1.0) // Neon cyan
      particleSystem.colorDead = new BABYLON.Color4(0.5, 0.0, 1.0, 0.0) // Purple fade
      
      // Size
      particleSystem.minSize = 0.1
      particleSystem.maxSize = 0.5
      
      // Life time of each particle
      particleSystem.minLifeTime = 1.0
      particleSystem.maxLifeTime = 3.0
      
      // Emission rate
      particleSystem.emitRate = 100
      
      // Blend mode
      particleSystem.blendMode = BABYLON.ParticleSystem.BLENDMODE_ONEONE
      
      // Gravity
      particleSystem.gravity = new BABYLON.Vector3(0, -9.81, 0)
      
      // Direction
      particleSystem.direction1 = new BABYLON.Vector3(-2, 8, -2)
      particleSystem.direction2 = new BABYLON.Vector3(2, 8, 2)
      
      // Speed
      particleSystem.minEmitPower = 1
      particleSystem.maxEmitPower = 3
      particleSystem.updateSpeed = 0.025
      
      console.log('Particle system created!')
      
    } catch (error) {
      console.error('Error creating particle system:', error)
    }
  }

  const startSimulation = () => {
    if (particleSystemRef.current) {
      particleSystemRef.current.start()
      setIsRunning(true)
      console.log('Simulation started!')
    }
  }

  const stopSimulation = () => {
    if (particleSystemRef.current) {
      particleSystemRef.current.stop()
      setIsRunning(false)
      console.log('Simulation stopped!')
    }
  }

  return (
    <div className="w-full h-screen bg-dark-bg flex">
      {/* Simple Control Panel */}
      <div className="w-80 bg-dark-surface border-r border-dark-border p-6">
        <h2 className="text-xl font-bold text-neon-cyan font-cyber tracking-wider mb-4">
          PARTICLE TEST
        </h2>
        
        {/* Performance Stats */}
        <div className="card mb-6 bg-dark-card border-neon-cyan/30">
          <h3 className="text-neon-green font-mono font-bold mb-3">STATS</h3>
          <div className="space-y-2 font-mono text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">FPS:</span>
              <span className="text-neon-green">{performanceStats.fps}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Particles:</span>
              <span className="text-neon-cyan">{performanceStats.particles}</span>
            </div>
          </div>
        </div>
        
        {/* Simple Controls */}
        <div className="space-y-3">
          <Button
            variant="primary"
            className="w-full"
            onClick={isRunning ? stopSimulation : startSimulation}
          >
            {isRunning ? 'STOP' : 'START'} PARTICLES
          </Button>
          
          <Button
            variant="outline"
            className="w-full"
            onClick={() => console.log('Debug info:', { 
              engine: engineRef.current, 
              scene: sceneRef.current, 
              particles: particleSystemRef.current 
            })}
          >
            DEBUG INFO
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
        
        <div className="absolute top-4 right-4 bg-dark-surface/80 backdrop-blur-sm border border-neon-cyan/30 p-4">
          <div className="font-mono text-sm space-y-1">
            <div className="text-neon-cyan">BABYLON.JS v6+</div>
            <div className="text-gray-400">Mouse: Orbit Camera</div>
            <div className="text-gray-400">Scroll: Zoom</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SimpleParticleTest
