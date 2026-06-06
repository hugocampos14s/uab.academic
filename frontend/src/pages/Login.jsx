import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { AlertCircle } from 'lucide-react'

function Login() {
  const navigate = useNavigate()
  const { login, isLoading, error } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [localError, setLocalError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLocalError('')

    if (!email || !password) {
      setLocalError('Email y contraseña son requeridos')
      return
    }

    try {
      const user = await login(email, password)
      // Redireccionar según el rol
      if (user.role === 'teacher') {
        navigate('/teacher')
      } else if (user.role === 'admin') {
        navigate('/admin')
      } else {
        navigate('/student')
      }
    } catch (err) {
      setLocalError(err.message || 'Error al iniciar sesión')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo y Título */}
        <div className="text-center mb-8">
          <div className="mb-4">
            <div className="w-16 h-16 bg-white rounded-full mx-auto flex items-center justify-center shadow-lg">
              <span className="text-2xl font-bold text-blue-600">UAB</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Sistema Académico
          </h1>
          <p className="text-blue-100">
            Universidad Adventista de Bolivia
          </p>
        </div>

        {/* Tarjeta de Login */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Iniciar Sesión
          </h2>

          {/* Mensaje de Error */}
          {(error || localError) && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">
                {error || localError}
              </p>
            </div>
          )}

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="label">
                Correo Electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
                placeholder="tu@correo.uab.edu.bo"
                disabled={isLoading}
              />
            </div>

            {/* Contraseña */}
            <div>
              <label className="label">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input"
                placeholder="••••••••"
                disabled={isLoading}
              />
            </div>

            {/* Botón Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn btn-primary py-3 font-semibold text-lg mt-6"
            >
              {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </button>
          </form>

          {/* Información Adicional */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600 text-center mb-4">
              ¿Necesitas ayuda?
            </p>
            <div className="space-y-2 text-sm">
              <p className="text-gray-600">
                <span className="font-semibold">Contacto IT:</span> Ing. Assiel Quispe
              </p>
              <p className="text-gray-600">
                <span className="font-semibold">Director Académico:</span> Ing. Hugo Campos
              </p>
            </div>
          </div>
        </div>

        {/* Pie de Página */}
        <p className="text-center text-blue-100 text-sm mt-6">
          © 2026 Universidad Adventista de Bolivia. Todos los derechos reservados.
        </p>
      </div>
    </div>
  )
}

export default Login
