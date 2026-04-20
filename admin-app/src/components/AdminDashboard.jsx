import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

const AdminDashboard = () => {
  const { isAuthenticated, user, login, logout } = useAuth()
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    recentUsers: 0,
    recentProducts: 0
  })
  const [loading, setLoading] = useState(true)
  const [loginForm, setLoginForm] = useState({ username: '', password: '' })
  const [loginError, setLoginError] = useState('')

  useEffect(() => {
    if (isAuthenticated) {
      fetchAdminStats()
    }
  }, [isAuthenticated])

  const fetchAdminStats = async () => {
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setStats({
      totalUsers: 1247,
      totalProducts: 89,
      recentUsers: 23,
      recentProducts: 5
    })
    setLoading(false)
  }

  const handleLogin = (e) => {
    e.preventDefault()
    const result = login(loginForm.username, loginForm.password)
    if (!result.success) {
      setLoginError(result.error)
    } else {
      setLoginError('')
    }
  }

  const handleLogout = () => {
    logout()
    setLoginForm({ username: '', password: '' })
  }

  if (!isAuthenticated) {
    return (
      <div className="login-container">
        <div className="auth-status">
          <h3>Admin Authentication Required</h3>
          <p>Please log in to access the admin dashboard</p>
        </div>
        
        <form onSubmit={handleLogin} className="form-container">
          <h3>Admin Login</h3>
          {loginError && <div className="error-message">{loginError}</div>}
          
          <div className="form-group">
            <label>Username:</label>
            <input
              type="text"
              value={loginForm.username}
              onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
              placeholder="Enter username"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              value={loginForm.password}
              onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              placeholder="Enter password"
              required
            />
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Login</button>
          </div>
          
          <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
            <p>Demo credentials: admin / admin123</p>
          </div>
        </form>
      </div>
    )
  }

  if (loading) {
    return <div className="loading">Loading admin dashboard...</div>
  }

  return (
    <div className="admin-dashboard">
      <div className="auth-status authenticated">
        <span>Logged in as: <strong>{user?.name}</strong> ({user?.role})</span>
        <button onClick={handleLogout}>Logout</button>
      </div>
      
      <h3>Admin Dashboard</h3>
      <p>System overview and management interface</p>
      
      <div className="admin-stats">
        <div className="admin-stat-card">
          <div className="admin-stat-value">{stats.totalUsers.toLocaleString()}</div>
          <div className="admin-stat-label">Total Users</div>
        </div>
        
        <div className="admin-stat-card">
          <div className="admin-stat-value">{stats.totalProducts}</div>
          <div className="admin-stat-label">Total Products</div>
        </div>
        
        <div className="admin-stat-card">
          <div className="admin-stat-value">{stats.recentUsers}</div>
          <div className="admin-stat-label">New Users (7 days)</div>
        </div>
        
        <div className="admin-stat-card">
          <div className="admin-stat-value">{stats.recentProducts}</div>
          <div className="admin-stat-label">New Products (7 days)</div>
        </div>
      </div>

      <div className="admin-actions">
        <h4>Quick Actions</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div className="admin-stat-card">
            <h5>User Management</h5>
            <p>Add, edit, or remove users</p>
          </div>
          <div className="admin-stat-card">
            <h5>Product Management</h5>
            <p>Manage product inventory</p>
          </div>
          <div className="admin-stat-card">
            <h5>System Settings</h5>
            <p>Configure system options</p>
          </div>
          <div className="admin-stat-card">
            <h5>Reports</h5>
            <p>View analytics and reports</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
