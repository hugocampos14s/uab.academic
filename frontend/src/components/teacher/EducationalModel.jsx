import React from 'react'
import { Download, Book } from 'lucide-react'

function EducationalModel() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Modelo Educativo Adventista</h1>

      <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-3">
          Filosofía de Educación Adventista
        </h2>
        <p className="text-purple-100 mb-4">
          La educación adventista se fundamenta en principios bíblicos y se compromete con el desarrollo
          integral del ser humano: espiritual, intelectual, físico y social.
        </p>
        <button className="flex items-center gap-2 bg-white text-purple-700 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 transition">
          <Download className="w-5 h-5" />
          Descargar Documento Completo (PDF)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <Book className="w-8 h-8 text-blue-600 mb-3" />
          <h3 className="text-xl font-bold text-gray-800 mb-3">
            Enfoque por Competencias
          </h3>
          <p className="text-gray-600 mb-4">
            Nuestro modelo educativo se basa en el desarrollo de competencias que preparen a los estudiantes
            para enfrentar los desafíos del mundo actual.
          </p>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>✓ Conocimientos teóricos sólidos</li>
            <li>✓ Habilidades prácticas aplicables</li>
            <li>✓ Actitudes y valores cristianos</li>
            <li>✓ Competencias socioemocionales</li>
          </ul>
        </div>

        <div className="card">
          <Book className="w-8 h-8 text-green-600 mb-3" />
          <h3 className="text-xl font-bold text-gray-800 mb-3">
            Principios Fundamentales
          </h3>
          <p className="text-gray-600 mb-4">
            Los principios que guían nuestro quehacer educativo son:
          </p>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>🔹 Excelencia académica</li>
            <li>🔹 Integralidad del aprendizaje</li>
            <li>🔹 Pertinencia social</li>
            <li>🔹 Responsabilidad ética</li>
          </ul>
        </div>
      </div>

      <div className="card">
        <h3 className="text-xl font-bold text-gray-800 mb-4">
          Roles del Docente en el Modelo
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="font-semibold text-blue-900 mb-2">Facilitador</p>
            <p className="text-sm text-blue-800">
              Guía el proceso de aprendizaje del estudiante de forma activa y participativa.
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <p className="font-semibold text-green-900 mb-2">Modelo</p>
            <p className="text-sm text-green-800">
              Demuestra con su vida los valores que enseña y busca el desarrollo integral.
            </p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <p className="font-semibold text-purple-900 mb-2">Evaluador</p>
            <p className="text-sm text-purple-800">
              Realiza evaluación continua y retroalimentación para mejorar el aprendizaje.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EducationalModel
