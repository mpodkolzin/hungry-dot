import React, { useEffect, useRef, useState } from 'react'

const Babylon2DParticles = () => {
  const canvasRef = useRef(null)
  const [particles, setParticles] = useState(0)
  const [fps, setFps] = useState(0)

  useEffect(() => {
    const initBabylon = async () => {
      try {
        console.log('Loading Babylon.js...')
        
        // Load Babylon.js from CDN instead of the broken ES6 import
        if (!window.BABYLON) {
          await new Promise((resolve, reject) => {
            const script = document.createElement('script')
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/babylonjs/6.0.0/babylon.min.js'
            script.onload = resolve
            script.onerror = reject
            document.head.appendChild(script)
          })
        }
        
        const BABYLON = window.BABYLON
        console.log('Babylon.js loaded successfully')
        
        const canvas = canvasRef.current
        const engine = new BABYLON.Engine(canvas, true)
        const scene = new BABYLON.Scene(engine)
        scene.clearColor = new BABYLON.Color4(0.04, 0.04, 0.08, 1.0)
        
        // Set up camera with better positioning
        const camera = new BABYLON.ArcRotateCamera("camera", -Math.PI / 2, Math.PI / 2.5, 30, BABYLON.Vector3.Zero(), scene)
        camera.attachControl(canvas) // Fixed the typo - no 's' at the end!
        camera.setTarget(BABYLON.Vector3.Zero())
        
        const light = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(0, 1, 0), scene)
        
        // Create particle system inline (no separate function)
        console.log('Creating particle system...')
        const particleSystem = new BABYLON.ParticleSystem("particles", 1000, scene)
        
        // Make sure we have a texture (particles need something to render)
        particleSystem.particleTexture = new BABYLON.Texture("https://assets.babylonjs.com/textures/flare.png", scene)
        
        particleSystem.emitter = BABYLON.Vector3.Zero()
        particleSystem.color1 = new BABYLON.Color4(1.0, 0.2, 0.6, 1.0)
        particleSystem.color2 = new BABYLON.Color4(0.0, 0.7, 1.0, 1.0)
        particleSystem.minSize = 0.1  // Tiny sand grain size
        particleSystem.maxSize = 0.3  // Still small but with some variation
        particleSystem.minLifeTime = 3.0  // Let them live longer since they're harder to see
        particleSystem.maxLifeTime = 6.0
        particleSystem.emitRate = 300  // More grains since they're smaller
        particleSystem.gravity = new BABYLON.Vector3(0, -9.81, 0)
        particleSystem.direction1 = new BABYLON.Vector3(-2, 8, -2)
        particleSystem.direction2 = new BABYLON.Vector3(2, 8, 2)
        particleSystem.minEmitPower = 2
        particleSystem.maxEmitPower = 4
        
        particleSystem.start()
        console.log('Particle system started!')
        console.log('Active particles:', particleSystem.getActiveCount())
        console.log('Is alive:', particleSystem.isAlive())
        
        // Add a simple sphere at the center to make sure rendering works (remove this later if you want)
        const testSphere = BABYLON.MeshBuilder.CreateSphere("testSphere", {diameter: 1}, scene)
        const testMaterial = new BABYLON.StandardMaterial("testMat", scene)
        testMaterial.emissiveColor = new BABYLON.Color3(0, 0.5, 0) // Dimmer green so it doesn't overpower the sand
        testMaterial.alpha = 0.3 // Make it semi-transparent
        testSphere.material = testMaterial
        
        // Render loop
        let frameCount = 0
        let lastTime = performance.now()
        
        engine.runRenderLoop(() => {
          scene.render()
          
          frameCount++
          const currentTime = performance.now()
          if (currentTime - lastTime >= 1000) {
            setFps(Math.round((frameCount * 1000) / (currentTime - lastTime)))
            setParticles(particleSystem.getActiveCount())
            frameCount = 0
            lastTime = currentTime
          }
        })
        
        console.log('Babylon.js setup complete!')
        
      } catch (error) {
        console.error('Error:', error)
      }
    }
    
    if (canvasRef.current) {
      initBabylon()
    }
  }, [])

  return (
    <div className="w-full h-screen bg-slate-900 flex">
      {/* Simple Controls */}
      <div className="w-60 bg-slate-800 border-r border-slate-600 p-4">
        <h2 className="text-cyan-400 font-bold mb-4">FRESH BABYLON TEST</h2>
        <div className="space-y-2 font-mono text-sm">
          <div>FPS: <span className="text-green-400">{fps}</span></div>
          <div>Particles: <span className="text-cyan-400">{particles}</span></div>
        </div>
      </div>
      
      {/* Canvas */}
      <div className="flex-1">
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ outline: 'none' }}
        />
      </div>
    </div>
  )
}

export default Babylon2DParticles