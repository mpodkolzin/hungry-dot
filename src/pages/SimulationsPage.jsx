// src/pages/SimulationsPage.jsx
import React from 'react'
import { Button } from '../components/ui'

export default function SimulationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-neon-cyan font-cyber tracking-wider">
          PARTICLE SIMULATIONS
        </h1>
        <Button variant="primary">
          CREATE NEW
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Simulation cards will go here */}
      </div>
    </div>
  )
}