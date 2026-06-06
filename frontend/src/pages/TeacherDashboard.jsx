import React, { useState, useEffect } from 'react'
import { useNavigate, Routes, Route } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { apiClient } from '../store/authStore'
import Sidebar from '../components/teacher/Sidebar'
import Header from '../components/Header'
import TeacherHome from '../components/teacher/Home'
import MyCourses from '../components/teacher/MyCourses'
import CourseDetail from '../components/teacher/CourseDetail'
import GradesManager from '../components/teacher/GradesManager'
import ExitTickets from '../components/teacher/ExitTickets'
import EducationalModel from '../components/teacher/EducationalModel'
import Calendar from '../components/teacher/Calendar'
import Protocols from '../components/teacher/Protocols'

function TeacherDashboard() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const response = await apiClient.get('/courses')
      setCourses(response.data.data)
    } catch (error) {
      console.error('Error fetching courses:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar onLogout={handleLogout} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} onLogout={handleLogout} />
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<TeacherHome user={user} courses={courses} loading={loading} />} />
            <Route path="/courses" element={<MyCourses courses={courses} loading={loading} onRefresh={fetchCourses} />} />
            <Route path="/courses/:courseId" element={<CourseDetail courses={courses} />} />
            <Route path="/courses/:courseId/grades" element={<GradesManager courses={courses} />} />
            <Route path="/courses/:courseId/exit-tickets" element={<ExitTickets courses={courses} />} />
            <Route path="/educational-model" element={<EducationalModel />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/protocols" element={<Protocols />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default TeacherDashboard
