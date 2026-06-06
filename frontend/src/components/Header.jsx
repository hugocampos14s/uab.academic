import React, { useState } from 'react'
import { LogOut, Menu, X } from 'lucide-react'

function Header({ user, onLogout }) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-full px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold text-blue-600">
            UAB Academic System
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <div className="text-right">
            <p className="font-semibold text-gray-800">
              {user?.firstName} {user?.lastName}
            </p>
            <p className="text-sm text-gray-500 capitalize">
              {user?.role === 'teacher' ? 'Docente' : user?.role === 'admin' ? 'Administrador' : 'Estudiante'}
            </p>
          </div>
          <button
            onClick={onLogout}
            className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
            title="Cerrar sesión"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>

        <button
          onClick={() => setShowMenu(!showMenu)}
          className="md:hidden p-2 bg-gray-100 rounded-lg"
        >
          {showMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menú mobile */}
      {showMenu && (
        <div className="md:hidden bg-gray-50 px-6 py-4 border-t">
          <div className="mb-4 pb-4 border-b">
            <p className="font-semibold text-gray-800">
              {user?.firstName} {user?.lastName}
            </p>
            <p className="text-sm text-gray-500 capitalize">
              {user?.role === 'teacher' ? 'Docente' : user?.role === 'admin' ? 'Administrador' : 'Estudiante'}
            </p>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
          >
            <LogOut className="w-4 h-4" />
            Cerrar sesión
          </button>
        </div>
      )}
    </header>
  )
}

export default Header
