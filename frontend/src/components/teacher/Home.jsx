import React from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Users, AlertCircle, CheckCircle, FileText, Calendar, Shield } from 'lucide-react'

function TeacherHome({ user, courses, loading }) {
  const activeCourses = courses.filter(c => c.isActive)
  const totalStudents = courses.reduce((sum, course) => {
    // Esto se calcularía mejor con datos del backend
    return sum + 20 // Placeholder
  }, 0)

  return (
    <div className="p-8 space-y-8">
      {/* Bienvenida */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-2">
          ¡Bienvenido, {user?.firstName}!
        </h1>
        <p className="text-blue-100 text-lg">
          Gestiona tus cursos, calificaciones y retroalimentación de estudiantes desde un solo lugar.
        </p>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Mis Cursos</p>
              <p className="text-3xl font-bold text-gray-800">{activeCourses.length}</p>
            </div>
            <BookOpen className="w-12 h-12 text-blue-500 opacity-20" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Estudiantes Totales</p>
              <p className="text-3xl font-bold text-gray-800">{totalStudents}</p>
            </div>
            <Users className="w-12 h-12 text-green-500 opacity-20" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Pendientes</p>
              <p className="text-3xl font-bold text-gray-800">3</p>
            </div>
            <AlertCircle className="w-12 h-12 text-yellow-500 opacity-20" />
          </div>
        </div>
      </div>

      {/* Accesos Rápidos */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Accesos Rápidos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            to="/teacher/courses"
            className="card hover:shadow-lg hover:scale-105 transition transform cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <BookOpen className="w-10 h-10 text-blue-600" />
              <div>
                <h3 className="font-semibold text-gray-800">Mis Asignaturas</h3>
                <p className="text-sm text-gray-600">Gestiona tus cursos</p>
              </div>
            </div>
          </Link>

          <Link
            to="/teacher/educational-model"
            className="card hover:shadow-lg hover:scale-105 transition transform cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <FileText className="w-10 h-10 text-purple-600" />
              <div>
                <h3 className="font-semibold text-gray-800">Modelo Educativo</h3>
                <p className="text-sm text-gray-600">Filosofía UAB</p>
              </div>
            </div>
          </Link>

          <Link
            to="/teacher/calendar"
            className="card hover:shadow-lg hover:scale-105 transition transform cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <Calendar className="w-10 h-10 text-orange-600" />
              <div>
                <h3 className="font-semibold text-gray-800">Calendario 2026-2</h3>
                <p className="text-sm text-gray-600">Fechas importantes</p>
              </div>
            </div>
          </Link>

          <Link
            to="/teacher/protocols"
            className="card hover:shadow-lg hover:scale-105 transition transform cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <Shield className="w-10 h-10 text-red-600" />
              <div>
                <h3 className="font-semibold text-gray-800">Protocolos</h3>
                <p className="text-sm text-gray-600">Responsabilidades</p>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Próximas Tareas */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Próximas Tareas</h2>
        <div className="card space-y-4">
          <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
            <div>
              <p className="font-semibold text-gray-800">Subir sílabo de Matemáticas I</p>
              <p className="text-sm text-gray-600">Vence en 2 días</p>
            </div>
          </div>
          <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
            <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0" />
            <div>
              <p className="font-semibold text-gray-800">Calificar segunda instancia</p>
              <p className="text-sm text-gray-600">3 estudiantes pendientes</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0" />
            <div>
              <p className="font-semibold text-gray-800">Aplicar tickets de salida</p>
              <p className="text-sm text-gray-600">Obligatorio cada sesión</p>
            </div>
          </div>
        </div>
      </div>

      {/* Información Importante */}
      <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-6">
        <h3 className="font-semibold text-blue-900 mb-2">
          💡 Recuerda
        </h3>
        <ul className="space-y-2 text-blue-800 text-sm">
          <li>• Responde a las consultas de estudiantes en máximo 48-72 horas</li>
          <li>• Aplica tickets de salida al final de cada clase</li>
          <li>• Pasa una lista de asistencia diaria</li>
          <li>• Retroalimenta todas las actividades de los estudiantes</li>
        </ul>
      </div>
    </div>
  )
}

export default TeacherHome
