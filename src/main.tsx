// src/main.tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import App from './App'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Onboarding from './pages/Onboarding'
import RequestPasswordReset from './pages/RequestPasswordReset'
import AuthCallback from './pages/AuthCallback'
import NotFound from './pages/NotFound'

import Protected from './components/Protected'
import { AuthProvider } from '@/contexts/AuthContext'

// WICHTIG: Tailwind (global CSS) & i18n initialisieren
import './styles/globals.css'
import '@/lib/i18n'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // enthält Header + <Outlet />
    children: [
      { index: true, element: <Home /> },

      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: 'reset', element: <RequestPasswordReset /> },
      { path: 'auth/callback', element: <AuthCallback /> },
      { path: 'onboarding', element: <Onboarding /> },

      {
        path: 'dashboard',
        element: (
          <Protected>
            <Dashboard />
          </Protected>
        ),
      },

      { path: '*', element: <NotFound /> },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
)
