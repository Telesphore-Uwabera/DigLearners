import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import '@/styles.css'
import '@/components/layout/AppLayout.css'
import '@/components/layout/Sidebar.css'
import '@/components/DashboardStyles.css'
import '@/pages/AdminPages.css'
import '@/pages/Login.css'

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

