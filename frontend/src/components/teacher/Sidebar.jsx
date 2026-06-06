import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Home,
  BookOpen,
  BarChart3,
  MessageSquare,
  FileText,
  Calendar,
  Shield,
  LogOut,
  ChevronDown,
} from 'lucide-react'

function Sidebar({ onLogout }) {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(true)

  const isActive = (path) => location.pathname.startsWith(path)

  const navItems = [
    { icon: Home, label: 'Dashboard', path: '/teacher', exact: true },
    { icon: BookOpen, label: 'Mis Cursos', path: '/teacher/courses' },
    { icon: BarChart3, label: 'Calificaciones', path: '/teacher/courses' },
    { icon: MessageSquare, label: 'Tickets de Salida', path: '/teacher/courses' },
    { icon: FileText, label: 'Modelo Educativo', path: '/teacher/educational-model' },
    { icon: Calendar, label: 'Calendario', path: '/teacher/calendar' },
    { icon: Shield, label: 'Protocolos', path: '/teacher/protocols' },
  ]

  return (
    <aside
      className={`${
        isOpen ? 'w-64' : 'w-20'
      } bg-gradient-to-b from-blue-700 to-blue-900 text-white transition-all duration-300 flex flex-col h-screen shadow-lg`}
    >
      {/* Logo */}
      <div className="p-4 flex items-center justify-between border-b border-blue-600">
        {isOpen && <h2 className="text-xl font-bold">UAB</h2>}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1 hover:bg-blue-600 rounded transition"
        >
          <ChevronDown className={`w-5 h-5 transition-transform ${!isOpen ? 'rotate-90' : ''}`} />
        </button>
      </div>

      {/* Navegación */}
      <nav className="flex-1 px-2 py-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-4 px-4 py-3 rounded-lg transition ${
              isActive(item.path)
                ? 'bg-white text-blue-700 font-semibold'
                : 'text-blue-100 hover:bg-blue-600'
            }`}
            title={!isOpen ? item.label : ''}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {isOpen && <span>{item.label}</span>}
          </Link>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-blue-600">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-lg text-blue-100 hover:bg-red-600 transition"
          title={!isOpen ? 'Cerrar sesión' : ''}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {isOpen && <span>Cerrar sesión</span>}
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
