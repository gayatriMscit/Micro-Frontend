import React, { useState, Suspense, lazy } from 'react'
import './WebApp.css'

// Lazy load components
const Dashboard = lazy(() => import('./components/Dashboard'))
const UserList = lazy(() => import('./components/UserList'))
const ProductList = lazy(() => import('./components/ProductList'))

const WebApp = () => {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Suspense fallback={<div className="loading">Loading Dashboard...</div>}>
            <Dashboard />
          </Suspense>
        )
      case 'users':
        return (
          <Suspense fallback={<div className="loading">Loading Users...</div>}>
            <UserList />
          </Suspense>
        )
      case 'products':
        return (
          <Suspense fallback={<div className="loading">Loading Products...</div>}>
            <ProductList />
          </Suspense>
        )
      default:
        return null
    }
  }

  return (
    <div className="web-app">
      <div className="web-app-header">
        <h2>Web Application</h2>
        <p>User-facing dashboard with data visualization</p>
      </div>
      
      <div className="tab-navigation">
        <button
          className={`tab-button ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </button>
        <button
          className={`tab-button ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button
          className={`tab-button ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          Products
        </button>
      </div>

      <div className="tab-content">
        {renderContent()}
      </div>
    </div>
  )
}

export default WebApp
