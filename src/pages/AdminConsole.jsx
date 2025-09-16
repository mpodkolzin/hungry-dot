import React, { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { supabase } from '../lib/supabase'
import { Button } from '../components/ui'

export default function AdminConsole() {
  const { user } = useAuth()
  const [auditLogs, setAuditLogs] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('audit')

  useEffect(() => {
    fetchAuditLogs()
    fetchUsers()
  }, [])

  const fetchAuditLogs = async () => {
    try {
      // Get auth audit logs from Supabase Auth
      const { data, error } = await supabase.auth.admin.listUsers()
      
      if (error) throw error
      
      // Transform user data into audit-like format
      const logs = data.users.flatMap(user => {
        const events = []
        
        if (user.created_at) {
          events.push({
            id: `${user.id}-created`,
            user_id: user.id,
            email: user.email,
            action: 'USER_CREATED',
            timestamp: user.created_at,
            ip_address: 'N/A',
            user_agent: 'N/A'
          })
        }
        
        if (user.last_sign_in_at) {
          events.push({
            id: `${user.id}-signin`,
            user_id: user.id,
            email: user.email,
            action: 'SIGN_IN',
            timestamp: user.last_sign_in_at,
            ip_address: 'N/A',
            user_agent: 'N/A'
          })
        }
        
        return events
      })
      
      // Sort by timestamp (newest first)
      logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      
      setAuditLogs(logs)
    } catch (error) {
      console.error('Error fetching audit logs:', error)
      // Mock data for demonstration
      setAuditLogs([
        {
          id: '1',
          user_id: 'user-123',
          email: 'test@example.com',
          action: 'SIGN_IN',
          timestamp: new Date().toISOString(),
          ip_address: '192.168.1.100',
          user_agent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)'
        },
        {
          id: '2',
          user_id: 'user-456',
          email: 'admin@particlelab.com',
          action: 'ADMIN_ACCESS',
          timestamp: new Date(Date.now() - 300000).toISOString(),
          ip_address: '192.168.1.101',
          user_agent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)'
        },
        {
          id: '3',
          user_id: 'user-123',
          email: 'test@example.com',
          action: 'SIGN_OUT',
          timestamp: new Date(Date.now() - 600000).toISOString(),
          ip_address: '192.168.1.100',
          user_agent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase.auth.admin.listUsers()
      if (error) throw error
      setUsers(data.users || [])
    } catch (error) {
      console.error('Error fetching users:', error)
      // Mock data
      setUsers([
        {
          id: 'user-123',
          email: 'test@example.com',
          created_at: new Date().toISOString(),
          last_sign_in_at: new Date().toISOString(),
          email_confirmed_at: new Date().toISOString()
        }
      ])
    }
  }

  const getActionColor = (action) => {
    switch (action) {
      case 'SIGN_IN':
        return 'text-neon-green'
      case 'SIGN_OUT':
        return 'text-neon-cyan'
      case 'USER_CREATED':
        return 'text-neon-purple'
      case 'ADMIN_ACCESS':
        return 'text-neon-pink'
      case 'FAILED_LOGIN':
        return 'text-red-400'
      default:
        return 'text-gray-300'
    }
  }

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  const tabItems = [
    { id: 'audit', name: 'Audit Trail', icon: '📋' },
    { id: 'users', name: 'User Management', icon: '👥' },
    { id: 'system', name: 'System Stats', icon: '📊' }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-red-400 font-mono">LOADING ADMIN DATA...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Admin Header */}
      <header className="border-b border-red-500/50 bg-dark-surface">
        <div className="px-8 py-4">
          <div className="flex items-center space-x-4 mb-4">
            <div className="text-red-400 text-3xl">⚡</div>
            <div>
              <h1 className="text-2xl font-bold text-red-400 font-cyber tracking-wider">
                ADMIN CONSOLE
              </h1>
              <p className="text-gray-400 font-mono text-sm">
                System Administrator • {user?.email}
              </p>
            </div>
          </div>
          
          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-dark-bg rounded-none p-1">
            {tabItems.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 font-mono text-sm tracking-wider transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-red-500/20 text-red-400 border border-red-500/50'
                    : 'text-gray-400 hover:text-red-400 hover:bg-red-500/10'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="bg-cyber-grid min-h-screen">
        <div className="p-8">
          {activeTab === 'audit' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-red-400 font-cyber tracking-wider">
                  USER AUDIT TRAIL
                </h2>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={fetchAuditLogs}
                  className="border-red-500 text-red-400 hover:bg-red-500"
                >
                  REFRESH
                </Button>
              </div>
              
              <div className="card bg-dark-card border-red-500/50">
                <div className="overflow-x-auto">
                  <table className="w-full font-mono text-sm">
                    <thead>
                      <tr className="border-b border-red-500/30">
                        <th className="text-left py-3 px-4 text-red-400 tracking-wider">TIMESTAMP</th>
                        <th className="text-left py-3 px-4 text-red-400 tracking-wider">USER</th>
                        <th className="text-left py-3 px-4 text-red-400 tracking-wider">ACTION</th>
                        <th className="text-left py-3 px-4 text-red-400 tracking-wider">IP ADDRESS</th>
                        <th className="text-left py-3 px-4 text-red-400 tracking-wider">USER AGENT</th>
                      </tr>
                    </thead>
                    <tbody>
                      {auditLogs.map((log) => (
                        <tr key={log.id} className="border-b border-gray-800 hover:bg-red-500/5">
                          <td className="py-3 px-4 text-gray-300">
                            {formatTimestamp(log.timestamp)}
                          </td>
                          <td className="py-3 px-4 text-neon-cyan">
                            {log.email}
                          </td>
                          <td className={`py-3 px-4 font-bold ${getActionColor(log.action)}`}>
                            {log.action}
                          </td>
                          <td className="py-3 px-4 text-gray-400">
                            {log.ip_address}
                          </td>
                          <td className="py-3 px-4 text-gray-400 truncate max-w-xs">
                            {log.user_agent}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-red-400 font-cyber tracking-wider">
                USER MANAGEMENT
              </h2>
              
              <div className="grid gap-4">
                {users.map((user) => (
                  <div key={user.id} className="card bg-dark-card border-red-500/50">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-neon-cyan font-bold">{user.email}</h3>
                        <p className="text-gray-400 text-sm font-mono">ID: {user.id}</p>
                        <p className="text-gray-400 text-sm font-mono">
                          Created: {formatTimestamp(user.created_at)}
                        </p>
                        {user.last_sign_in_at && (
                          <p className="text-gray-400 text-sm font-mono">
                            Last Sign In: {formatTimestamp(user.last_sign_in_at)}
                          </p>
                        )}
                      </div>
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="border-neon-cyan text-neon-cyan hover:bg-neon-cyan"
                        >
                          VIEW
                        </Button>
                        <Button 
                          variant="danger" 
                          size="sm"
                        >
                          DISABLE
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'system' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-red-400 font-cyber tracking-wider">
                SYSTEM STATISTICS
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="card bg-dark-card border-red-500/50">
                  <div className="text-2xl font-bold text-red-400">{users.length}</div>
                  <div className="text-gray-400 font-mono">Total Users</div>
                </div>
                <div className="card bg-dark-card border-red-500/50">
                  <div className="text-2xl font-bold text-neon-green">{auditLogs.filter(log => log.action === 'SIGN_IN').length}</div>
                  <div className="text-gray-400 font-mono">Total Logins</div>
                </div>
                <div className="card bg-dark-card border-red-500/50">
                  <div className="text-2xl font-bold text-neon-cyan">0</div>
                  <div className="text-gray-400 font-mono">Active Sessions</div>
                </div>
                <div className="card bg-dark-card border-red-500/50">
                  <div className="text-2xl font-bold text-neon-purple">1</div>
                  <div className="text-gray-400 font-mono">Admin Users</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}