import React from 'react'
import { useParams } from 'react-router-dom'

function CourseDetail({ courses }) {
  const { courseId } = useParams()
  const course = courses.find(c => c.id === courseId)

  if (!course) {
    return (
      <div className="p-8">
        <div className="card text-center py-12">
          <p className="text-gray-600">Curso no encontrado</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">{course.name}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Información General</h2>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Código</p>
              <p className="font-semibold text-gray-800">{course.code}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Créditos</p>
              <p className="font-semibold text-gray-800">{course.credits}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Semestre</p>
              <p className="font-semibold text-gray-800">{course.semester}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Programa</p>
              <p className="font-semibold text-gray-800">{course.program}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Acciones Rápidas</h2>
          <div className="space-y-2">
            <button className="w-full btn btn-primary py-3 text-left">
              📊 Gestionar Calificaciones
            </button>
            <button className="w-full btn btn-secondary py-3 text-left">
              📋 Ver Syllabus
            </button>
            <button className="w-full btn btn-secondary py-3 text-left">
              💬 Tickets de Salida
            </button>
            <button className="w-full btn btn-secondary py-3 text-left">
              👥 Lista de Estudiantes
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseDetail
