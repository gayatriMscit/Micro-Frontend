import React, { useState, useEffect } from 'react'

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    activeUsers: 0,
    revenue: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    const fetchStats = async () => {
      setLoading(true)
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setStats({
        totalUsers: 1247,
        totalProducts: 89,
        activeUsers: 324,
        revenue: 45678
      })
      setLoading(false)
    }

    fetchStats()
  }, [])

  if (loading) {
    return <div className="loading">Loading dashboard stats...</div>
  }

  return (
    <div className="dashboard">
      <h3>Dashboard Overview</h3>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.totalUsers.toLocaleString()}</div>
          <div className="stat-label">Total Users</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{stats.totalProducts}</div>
          <div className="stat-label">Products</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{stats.activeUsers.toLocaleString()}</div>
          <div className="stat-label">Active Users</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">${stats.revenue.toLocaleString()}</div>
          <div className="stat-label">Revenue</div>
        </div>
      </div>

      <div className="chart-container">
        <h4>Recent Activity</h4>
        <div className="activity-chart">
          <div className="chart-bar" style={{ height: '60%' }}></div>
          <div className="chart-bar" style={{ height: '80%' }}></div>
          <div className="chart-bar" style={{ height: '45%' }}></div>
          <div className="chart-bar" style={{ height: '90%' }}></div>
          <div className="chart-bar" style={{ height: '70%' }}></div>
          <div className="chart-bar" style={{ height: '85%' }}></div>
          <div className="chart-bar" style={{ height: '65%' }}></div>
        </div>
        <div className="chart-labels">
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
          <span>Sun</span>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
