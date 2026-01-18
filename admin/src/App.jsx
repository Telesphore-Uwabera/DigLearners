import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/contexts/AuthContext.jsx'

// Admin Pages
import AdminApp from '@/pages/AdminApp.jsx'
import Login from '@/pages/Login.jsx'

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, isAuthenticated, loading } = useAuth()

  const hasToken = typeof window !== 'undefined' && !!localStorage.getItem('authToken')

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #FF677D, #F8B400)',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{
          textAlign: 'center',
          background: 'white',
          padding: '2rem',
          borderRadius: '25px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚙️</div>
          <h2 style={{ color: '#2D3748', margin: '0 0 1rem 0' }}>Loading Admin Panel...</h2>
          <p style={{ color: '#4A5568', margin: 0 }}>Verifying access...</p>
        </div>
      </div>
    )
  }

  if (hasToken && !user && !loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #FF677D, #F8B400)',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{
          textAlign: 'center',
          background: 'white',
          padding: '2rem',
          borderRadius: '25px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚙️</div>
          <h2 style={{ color: '#2D3748', margin: '0 0 1rem 0' }}>Verifying...</h2>
          <p style={{ color: '#4A5568', margin: 0 }}>Checking admin credentials...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated && !hasToken) {
    return <Navigate to="/login" replace />
  }

  if (user && user.role !== 'admin') {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #FF677D, #F8B400)',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{
          textAlign: 'center',
          background: 'white',
          padding: '2rem',
          borderRadius: '25px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚫</div>
          <h2 style={{ color: '#2D3748', margin: '0 0 1rem 0' }}>Access Denied</h2>
          <p style={{ color: '#4A5568', margin: 0 }}>Admin access required</p>
        </div>
      </div>
    )
  }

  return children
}

// App Component
function App() {
  return (
    <BrowserRouter
      basename="/admin"
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}
    >
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}

// Routes Component
function AppRoutes() {
  const { user, login, logout, isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #FF677D, #F8B400)',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{
          textAlign: 'center',
          background: 'white',
          padding: '2rem',
          borderRadius: '25px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚙️</div>
          <h2 style={{ color: '#2D3748', margin: '0 0 1rem 0' }}>Loading...</h2>
          <p style={{ color: '#4A5568', margin: 0 }}>Initializing admin panel...</p>
        </div>
      </div>
    )
  }

  const handleLogin = async (credentials) => {
    try {
      const result = await login(credentials)
      return result || { success: true }
    } catch (error) {
      console.error('[AppRoutes] handleLogin error:', error)
      return { success: false, error: error.message }
    }
  }

  return (
    <Routes>
      {/* Login Route */}
      <Route
        path="/login"
        element={
          isAuthenticated && user?.role === 'admin' ?
            <Navigate to="/dashboard" replace /> :
            <Login onLogin={handleLogin} />
        }
      />

      {/* Protected Admin Routes */}
      <Route
        path="/dashboard/*"
        element={
          <ProtectedRoute>
            <AdminApp />
          </ProtectedRoute>
        }
      />

      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* 404 Route */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App

