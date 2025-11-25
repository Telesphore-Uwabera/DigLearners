// Admin App - Administrator Interface
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext.jsx'
import AppLayout from '@/components/layout/AppLayout.jsx'
import AdminDashboard from './AdminDashboard.jsx'
import UserManagement from './UserManagement.jsx'
import ContentManagement from './ContentManagement.jsx'
import Analytics from './Analytics.jsx'
import Settings from './Settings.jsx'
import Reports from './Reports.jsx'

const AdminApp = () => {
  const { user, logout } = useAuth()

  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" replace />
  }

  return (
    <AppLayout user={user} onLogout={logout}>
      <Routes>
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/content" element={<ContentManagement />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AppLayout>
  )
}

export default AdminApp
