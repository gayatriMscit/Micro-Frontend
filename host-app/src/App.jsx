import React, { Suspense, lazy } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { AuthProvider } from 'sharedUI/AuthContext'
import Button from 'sharedUI/Button'
import Card from 'sharedUI/Card'
import './App.css'

// Lazy load remote apps
const WebApp = lazy(() => import('webApp/WebApp'))
const AdminApp = lazy(() => import('adminApp/AdminApp'))

function App() {
  const location = useLocation()

  return (
    <AuthProvider>
      <div className="App">
        <header className="App-header">
          <h1>Micro Frontend Host App  Demo</h1>
          <nav className=" ">
            <Button 
              as={Link} 
              to="/" 
              variant={location.pathname === '/' ? 'primary' : 'ghost'}
            >
              Home
            </Button>
            <Button 
              as={Link} 
              to="/web" 
              variant={location.pathname === '/web' ? 'primary' : 'ghost'}
            >
              Web App
            </Button>
            <Button 
              as={Link} 
              to="/admin" 
              variant={location.pathname === '/admin' ? 'primary' : 'ghost'}
            >
              Admin App
            </Button>
          </nav>
        </header>

        <main>
          <Routes>
            <Route 
              path="/" 
              element={
                <div className="home-page">
                  <h2>Welcome to Micro Frontend Demo</h2>
                  <p>This is the host application that manages multiple micro frontends.</p>
                  <div className="feature-grid">
                    <Card 
                      title="Web App"
                      subtitle="User-facing dashboard with mock data visualization"
                      hover
                    >
                      <p>Explore our user-friendly interface with real-time data visualization and interactive components.</p>
                      <Button as={Link} to="/web" variant="primary" style={{ marginTop: '1rem' }}>
                        Open Web App
                      </Button>
                    </Card>
                    <Card 
                      title="Admin App"
                      subtitle="Admin dashboard for managing application data"
                      hover
                    >
                      <p>Access administrative tools for managing users, products, and system settings.</p>
                      <Button as={Link} to="/admin" variant="danger" style={{ marginTop: '1rem' }}>
                        Open Admin App
                      </Button>
                    </Card>
                  </div>
                </div>
              } 
            />
            <Route 
              path="/web" 
              element={
                <Suspense fallback={<div className="loading">Loading Web App...</div>}>
                  <WebApp />
                </Suspense>
              } 
            />
            <Route 
              path="/admin" 
              element={
                <Suspense fallback={<div className="loading">Loading Admin App...</div>}>
                  <AdminApp />
                </Suspense>
              } 
            />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  )
}

export default App
