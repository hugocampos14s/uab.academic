import React from 'react'
import { Download, CheckCircle } from 'lucide-react'

function Protocols() {
  const teacherResponsibilities = [
    'Puntualidad en el inicio de clases',
    'Llamar lista de asistencia diariamente',
    'Calificar y retroalimentar todas las actividades',
    'Responder consultas de estudiantes (máximo 48-72 horas)',
    'Resolver conflictos de notas directamente con el estudiante primero',
    'Subir syllabus en el plazo establecido',
    'Aplicar diagnóstico de aprendizaje en primeras clases',
    'Aplicar tickets de salida al final de cada sesión',
    'Reportar segundas instancias en plazo establecido',
    'Participar en reuniones de coordinación',
  ]

  const studentResponsibilities = [
    'Asistencia regular a las clases (mínimo 80%)',
    'Puntualidad en el horario de clases',
    'Completar y entregar las actividades asignadas',
    'Participar activamente en el proceso de aprendizaje',
    'Respetar el código de ética universitaria',
    'Comunicar dificultades académicas oportunamente',
    'Responder tickets de salida con honestidad',
    'Cumplir con las normas de convivencia',
  ]

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Protocolos de Responsabilidades</h1>

      <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-3">
          Compromiso con la Excelencia Académica
        </h2>
        <p className="text-indigo-100 mb-4">
          Los protocolos que se presentan a continuación establecen las responsabilidades
          de docentes y estudiantes para asegurar un proceso de enseñanza-aprendizaje de calidad.
        </p>
        <button className="flex items-center gap-2 bg-white text-indigo-700 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition">
          <Download className="w-5 h-5" />
          Descargar Documento Completo
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Responsabilidades del Docente */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            📚 Responsabilidades del Docente
          </h2>
          <div className="space-y-3">
            {teacherResponsibilities.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Responsabilidades del Estudiante */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            👥 Responsabilidades del Estudiante
          </h2>
          <div className="space-y-3">
            {studentResponsibilities.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Proceso de Resolución de Conflictos */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-800 mb-6">
          ⚖️ Proceso de Resolución de Conflictos
        </h2>
        <div className="space-y-4">
          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              1
            </div>
            <div>
              <p className="font-semibold text-gray-800">Diálogo Directo</p>
              <p className="text-gray-600 text-sm">
                El estudiante conversa primero con el docente sobre la inquietud
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              2
            </div>
            <div>
              <p className="font-semibold text-gray-800">Acuerdo Mutuo</p>
              <p className="text-gray-600 text-sm">
                Docente y estudiante buscan resolver la situación de forma consensuada
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              3
            </div>
            <div>
              <p className="font-semibold text-gray-800">Escalamiento (Si es necesario)</p>
              <p className="text-gray-600 text-sm">
                Solo en casos muy especiales, el asunto llega a la administración
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Evaluación y Calificación */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-800 mb-6">
          📊 Escala de Calificación
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 border-b-2 border-gray-300">
                <th className="table-header">Rango</th>
                <th className="table-header">Calificación</th>
                <th className="table-header">Descripción</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="table-cell font-semibold">90-100</td>
                <td className="table-cell">Excelente</td>
                <td className="table-cell">Cumplimiento excepcional de objetivos</td>
              </tr>
              <tr className="border-b">
                <td className="table-cell font-semibold">80-89</td>
                <td className="table-cell">Muy Bueno</td>
                <td className="table-cell">Cumplimiento satisfactorio de objetivos</td>
              </tr>
              <tr className="border-b">
                <td className="table-cell font-semibold">70-79</td>
                <td className="table-cell">Bueno</td>
                <td className="table-cell">Cumplimiento parcial de objetivos</td>
              </tr>
              <tr className="border-b">
                <td className="table-cell font-semibold">60-69</td>
                <td className="table-cell">Regular</td>
                <td className="table-cell">Cumplimiento mínimo de objetivos</td>
              </tr>
              <tr>
                <td className="table-cell font-semibold">0-59</td>
                <td className="table-cell">Insuficiente</td>
                <td className="table-cell">No cumple objetivos (requiere recuperación)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Protocols
