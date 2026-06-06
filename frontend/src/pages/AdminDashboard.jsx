import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import Header from '../components/Header'

function AdminDashboard() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header user={user} onLogout={handleLogout} />
      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Bienvenido, {user?.firstName}
          </h1>
          <p className="text-gray-600 text-lg mb-8">
            Panel Administrativo - Fase 3 en desarrollo
          </p>
          <div className="inline-block bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
            <p className="text-gray-700">
              Esta sección se habilitará en la Fase 3 del proyecto.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
