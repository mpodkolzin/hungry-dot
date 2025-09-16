import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database helpers for common operations
export const db = {
  // User profile operations
  profiles: {
    get: (userId) => 
      supabase.from('profiles').select('*').eq('id', userId).single(),
    
    update: (userId, updates) => 
      supabase.from('profiles').update(updates).eq('id', userId),
  },

  // Simulation operations  
  simulations: {
    getAll: (userId) => 
      supabase.from('simulations').select('*').eq('user_id', userId),
    
    getById: (id) => 
      supabase.from('simulations').select('*').eq('id', id).single(),
    
    create: (data) => 
      supabase.from('simulations').insert(data).select().single(),
    
    update: (id, data) => 
      supabase.from('simulations').update(data).eq('id', id).select().single(),
    
    delete: (id) => 
      supabase.from('simulations').delete().eq('id', id),
  },

  // Real-time subscriptions
  subscribe: {
    simulations: (userId, callback) => 
      supabase
        .channel('simulations')
        .on('postgres_changes', {
          event: '*',
          schema: 'public',
          table: 'simulations',
          filter: `user_id=eq.${userId}`
        }, callback)
        .subscribe(),
    
    simulationParams: (simulationId, callback) =>
      supabase
        .channel(`simulation-${simulationId}`)
        .on('postgres_changes', {
          event: 'UPDATE',
          schema: 'public', 
          table: 'simulations',
          filter: `id=eq.${simulationId}`
        }, callback)
        .subscribe(),
  }
}

// Storage helpers
export const storage = {
  simulations: {
    upload: (path, file) => 
      supabase.storage.from('simulations').upload(path, file),
    
    download: (path) => 
      supabase.storage.from('simulations').download(path),
    
    getPublicUrl: (path) => 
      supabase.storage.from('simulations').getPublicUrl(path),
    
    delete: (paths) => 
      supabase.storage.from('simulations').remove(paths),
  }
}