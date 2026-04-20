import React, { useState, Suspense, lazy } from 'react'
import { AuthProvider } from './context/AuthContext'
import './AdminApp.css'

// Lazy load components
const AdminDashboard = lazy(() => import('./components/AdminDashboard'))
const UserForm = lazy(() => import('./components/UserForm'))
const ProductForm = lazy(() => import('./components/ProductForm'))

const AdminApp = () => {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Suspense fallback={<div className="loading">Loading Dashboard...</div>}>
            <AdminDashboard />
          </Suspense>
        )
      case 'users':
        return (
          <Suspense fallback={<div className="loading">Loading User Form...</div>}>
            <UserForm />
          </Suspense>
        )
      case 'products':
        return (
          <Suspense fallback={<div className="loading">Loading Product Form...</div>}>
            <ProductForm />
          </Suspense>
        )
      default:
        return null
    }
  }

  return (
    <AuthProvider>
      <div className="admin-app">
        <div className="admin-app-header">
          <h2>Admin Application</h2>
          <p>Manage users, products, and system settings</p>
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
            Add User
          </button>
          <button
            className={`tab-button ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            Add Product
          </button>
        </div>

        <div className="tab-content">
          {renderContent()}
        </div>
      </div>
    </AuthProvider>
  )
}

export default AdminApp
