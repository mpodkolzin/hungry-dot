// App configuration
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'ParticleLab'
export const APP_URL = import.meta.env.VITE_APP_URL || 'http://localhost:5173'

// Routes
export const ROUTES = {
  HOME: '/',
  AUTH: '/auth',
  DASHBOARD: '/dashboard',
  DASHBOARD_OVERVIEW: '/dashboard',
  DASHBOARD_SIMULATIONS: '/dashboard/simulations',
  DASHBOARD_LIBRARY: '/dashboard/library',
  DASHBOARD_SETTINGS: '/dashboard/settings',
  ADMIN_CONSOLE: '/admin',
  NOT_FOUND: '*'
}

// Navigation items for dashboard
export const DASHBOARD_NAV_ITEMS = [
  {
    id: 'overview',
    name: 'Overview',
    icon: '📊',
    path: ROUTES.DASHBOARD_OVERVIEW
  },
  {
    id: 'simulations',
    name: 'Simulations',
    icon: '⚡',
    path: ROUTES.DASHBOARD_SIMULATIONS
  },
  {
    id: 'library',
    name: 'Library',
    icon: '📚',
    path: ROUTES.DASHBOARD_LIBRARY
  },
  {
    id: 'settings',
    name: 'Settings',
    icon: '⚙️',
    path: ROUTES.DASHBOARD_SETTINGS
  }
]

// Simulation default parameters
export const SIMULATION_DEFAULTS = {
  PARTICLE_COUNT: 1000,
  GRAVITY: -9.81,
  DAMPING: 0.99,
  PARTICLE_SIZE: 1.0,
  EMISSION_RATE: 100,
  LIFETIME: 5.0
}

// File upload limits
export const UPLOAD_LIMITS = {
  MAX_FILE_SIZE: 50 * 1024 * 1024, // 50MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/gif'],
  ALLOWED_VIDEO_TYPES: ['video/mp4', 'video/webm'],
  ALLOWED_MODEL_TYPES: ['application/json', 'text/plain']
}

// API endpoints (if you add custom API routes later)
export const API_ENDPOINTS = {
  RENDER: '/api/render',
  EXPORT: '/api/export',
  SHARE: '/api/share'
}

// Error messages
export const ERROR_MESSAGES = {
  AUTH: {
    INVALID_CREDENTIALS: 'Invalid email or password',
    USER_NOT_FOUND: 'User not found',
    EMAIL_NOT_CONFIRMED: 'Please check your email and confirm your account',
    WEAK_PASSWORD: 'Password should be at least 6 characters',
    EMAIL_ALREADY_REGISTERED: 'An account with this email already exists'
  },
  SIMULATION: {
    SAVE_FAILED: 'Failed to save simulation',
    LOAD_FAILED: 'Failed to load simulation',
    EXPORT_FAILED: 'Failed to export simulation'
  },
  GENERAL: {
    NETWORK_ERROR: 'Network error. Please check your connection.',
    UNEXPECTED_ERROR: 'An unexpected error occurred. Please try again.'
  }
}

// Success messages
export const SUCCESS_MESSAGES = {
  AUTH: {
    SIGNUP_SUCCESS: 'Account created successfully! Please check your email.',
    SIGNIN_SUCCESS: 'Welcome back!',
    SIGNOUT_SUCCESS: 'Signed out successfully',
    PASSWORD_RESET_SENT: 'Password reset email sent'
  },
  SIMULATION: {
    SAVED: 'Simulation saved successfully',
    EXPORTED: 'Simulation exported successfully',
    DELETED: 'Simulation deleted successfully'
  }
}