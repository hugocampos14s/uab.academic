import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Agregar token a las solicitudes
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null })
        try {
          const response = await api.post('/auth/login', { email, password })
          const { token, user } = response.data
          set({ token, user, isAuthenticated: true, isLoading: false })
          localStorage.setItem('token', token)
          return user
        } catch (error) {
          const errorMessage = error.response?.data?.error?.message || 'Login failed'
          set({ error: errorMessage, isLoading: false })
          throw error
        }
      },

      register: async (firstName, lastName, email, password, role = 'student') => {
        set({ isLoading: true, error: null })
        try {
          const response = await api.post('/auth/register', {
            firstName,
            lastName,
            email,
            password,
            role,
          })
          const { token, user } = response.data
          set({ token, user, isAuthenticated: true, isLoading: false })
          localStorage.setItem('token', token)
          return user
        } catch (error) {
          const errorMessage = error.response?.data?.error?.message || 'Registration failed'
          set({ error: errorMessage, isLoading: false })
          throw error
        }
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false })
        localStorage.removeItem('token')
      },

      getCurrentUser: async () => {
        set({ isLoading: true })
        try {
          const response = await api.get('/auth/me')
          set({ user: response.data.user, isLoading: false })
          return response.data.user
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      updatePassword: async (currentPassword, newPassword) => {
        set({ isLoading: true, error: null })
        try {
          await api.put('/auth/password', {
            currentPassword,
            newPassword,
          })
          set({ isLoading: false })
        } catch (error) {
          const errorMessage = error.response?.data?.error?.message || 'Password update failed'
          set({ error: errorMessage, isLoading: false })
          throw error
        }
      },
    }),
    {
      name: 'auth-store',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)

export const apiClient = api
