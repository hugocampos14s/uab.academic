import React from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Users, MoreVertical } from 'lucide-react'

function MyCourses({ courses, loading, onRefresh }) {
  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <p className="text-gray-600">Cargando cursos...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Mis Asignaturas</h1>
        <button
          onClick={onRefresh}
          className="btn btn-primary"
        >
          Actualizar
        </button>
      </div>

      {courses.length === 0 ? (
        <div className="card text-center py-12">
          <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">No tienes cursos asignados</p>
          <p className="text-gray-500 text-sm mt-2">
            Contacta al administrador para que te asigne un curso
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Link
              key={course.id}
              to={`/teacher/courses/${course.id}`}
              className="card hover:shadow-lg transition transform hover:scale-105 cursor-pointer"
            >
              <div className="mb-4">
                <h3 className="text-lg font-bold text-gray-800 mb-1">
                  {course.name}
                </h3>
                <p className="text-sm text-gray-600">
                  Código: {course.code}
                </p>
              </div>

              <div className="space-y-3 mb-4 pb-4 border-b border-gray-200">
                <div className="flex items-center gap-2 text-gray-700">
                  <BookOpen className="w-4 h-4" />
                  <span className="text-sm">{course.credits} créditos</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">Semestre: {course.semester}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 text-sm btn btn-primary py-2">
                  Detalle
                </button>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyCourses
