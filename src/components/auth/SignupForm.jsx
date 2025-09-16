import React, { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { Button, Input } from '../ui'

const SignupForm = ({ onToggleMode }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [validationError, setValidationError] = useState('')
  const { signUp, loading, error } = useAuth()

  const validateForm = () => {
    if (password.length < 6) {
      setValidationError('Password must be at least 6 characters')
      return false
    }
    if (password !== confirmPassword) {
      setValidationError('Passwords do not match')
      return false
    }
    setValidationError('')
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    console.log('Attempting signup...')
    const result = await signUp(email, password)
    console.log('Signup result:', result)
    
    // The redirect will be handled by AuthPage listening to auth state changes
    // No need to manually redirect here
  }

  const displayError = validationError || error

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-neon-pink font-cyber tracking-wider">USER REGISTRATION</h2>
        <p className="mt-2 text-gray-400 font-mono text-sm">Initialize new account</p>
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
          placeholder="PASSWORD (MIN 6 CHARS)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="bg-dark-surface border-grid-line text-gray-100 placeholder-gray-500"
          required
        />
        
        <Input
          type="password"
          placeholder="CONFIRM PASSWORD"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="bg-dark-surface border-grid-line text-gray-100 placeholder-gray-500"
          required
        />

        {displayError && (
          <div className="text-red-400 text-sm text-center bg-red-900/20 p-3 border border-red-500/50 font-mono">
            ERROR: {displayError}
          </div>
        )}

        <Button
          onClick={handleSubmit}
          loading={loading}
          className="w-full"
          disabled={!email || !password || !confirmPassword}
        >
          {loading ? 'CREATING USER...' : 'REGISTER'}
        </Button>
      </div>

      <div className="text-center">
        <button
          onClick={onToggleMode}
          className="text-neon-purple hover:text-neon-cyan transition-colors font-mono text-sm tracking-wider"
        >
          ACCESS EXISTING ACCOUNT
        </button>
      </div>
    </div>
  )
}

export default SignupForm