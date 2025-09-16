import React, { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { Button, Input } from '../ui'

const LoginForm = ({ onToggleMode }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { signIn, loading, error } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log('Attempting login...')
    const result = await signIn(email, password)
    console.log('Login result:', result)
    
    // The redirect will be handled by AuthPage listening to auth state changes
    // No need to manually redirect here
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-neon-cyan font-cyber tracking-wider">ACCESS GRANTED</h2>
        <p className="mt-2 text-gray-400 font-mono text-sm">Initialize user session</p>
      </div>

      <div className="space-y-4">
        <Input
          type="email"
          placeholder="USER.EMAIL"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-dark-surface border-grid-line text-gray-100 placeholder-gray-500"
          required
        />
        
        <Input
          type="password"
          placeholder="PASSWORD"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="bg-dark-surface border-grid-line text-gray-100 placeholder-gray-500"
          required
        />

        {error && (
          <div className="text-red-400 text-sm text-center bg-red-900/20 p-3 border border-red-500/50 font-mono">
            ERROR: {error}
          </div>
        )}

        <Button
          onClick={handleSubmit}
          loading={loading}
          className="w-full"
          disabled={!email || !password}
        >
          {loading ? 'AUTHENTICATING...' : 'LOGIN'}
        </Button>
      </div>

      <div className="text-center">
        <button
          onClick={onToggleMode}
          className="text-neon-purple hover:text-neon-cyan transition-colors font-mono text-sm tracking-wider"
        >
          CREATE NEW USER ACCOUNT
        </button>
      </div>
    </div>
  )
}

export default LoginForm