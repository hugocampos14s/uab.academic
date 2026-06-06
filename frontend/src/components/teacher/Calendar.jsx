import React from 'react'
import { Calendar as CalendarIcon, AlertCircle } from 'lucide-react'

function Calendar() {
  const calendarEvents = [
    { date: '2026-02-02', event: 'Inicio de semestres', type: 'event' },
    { date: '2026-02-16', event: 'Feriado - Carnaval', type: 'holiday' },
    { date: '2026-03-19', event: 'Primera evaluación', type: 'deadline' },
    { date: '2026-04-10', event: 'Semana Santa (asueto)', type: 'holiday' },
    { date: '2026-05-01', event: 'Día del Trabajo', type: 'holiday' },
    { date: '2026-05-15', event: 'Segunda evaluación', type: 'deadline' },
    { date: '2026-06-05', event: 'Fin de semestres', type: 'deadline' },
    { date: '2026-06-08', event: 'Segunda instancia', type: 'deadline' },
  ]

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Calendario Académico 2026-2</h1>

      <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-6 flex gap-4">
        <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-blue-900 mb-2">Información Importante</p>
          <ul className="space-y-1 text-sm text-blue-800">
            <li>• Ciclo de 20 semanas de clase (lunes a viernes)</li>
            <li>• Clases inicien el lunes de cada semana</li>
            <li>• Consulta con coordinación sobre fechas de feriados nacionales</li>
          </ul>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Fechas Importantes</h2>
        <div className="space-y-3">
          {calendarEvents.map((item, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-4 p-4 rounded-lg ${
                item.type === 'holiday'
                  ? 'bg-red-50 border-l-4 border-red-600'
                  : item.type === 'deadline'
                  ? 'bg-yellow-50 border-l-4 border-yellow-600'
                  : 'bg-blue-50 border-l-4 border-blue-600'
              }`}
            >
              <CalendarIcon className="w-5 h-5 flex-shrink-0" />
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{item.event}</p>
                <p className="text-sm text-gray-600">{item.date}</p>
              </div>
              <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                item.type === 'holiday'
                  ? 'bg-red-200 text-red-800'
                  : item.type === 'deadline'
                  ? 'bg-yellow-200 text-yellow-800'
                  : 'bg-blue-200 text-blue-800'
              }`}>
                {item.type === 'holiday' ? 'Feriado' : item.type === 'deadline' ? 'Fecha Límite' : 'Evento'}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-bold text-gray-800 mb-3">Sincronizar con Google Calendar</h3>
          <p className="text-gray-600 mb-4">
            Exporta este calendario a tu Google Calendar para recibir recordatorios automáticos.
          </p>
          <button className="btn btn-primary w-full">
            📅 Sincronizar Ahora
          </button>
        </div>

        <div className="card">
          <h3 className="text-lg font-bold text-gray-800 mb-3">Descargar Calendario</h3>
          <p className="text-gray-600 mb-4">
            Descarga el calendario en formato ICS para importarlo en cualquier aplicación.
          </p>
          <button className="btn btn-secondary w-full">
            ⬇️ Descargar ICS
          </button>
        </div>
      </div>
    </div>
  )
}

export default Calendar
