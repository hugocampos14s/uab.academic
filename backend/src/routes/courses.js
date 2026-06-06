import express from 'express';
import { getCoursesByTeacher, getCourseById, createCourse, updateCourse, deleteCourse } from '../controllers/courseController.js';
import { verifyToken, verifyRole } from '../middleware/auth.js';

const router = express.Router();

// Obtener cursos del docente autenticado
router.get('/', verifyToken, verifyRole('teacher', 'admin'), getCoursesByTeacher);

// Obtener curso específico
router.get('/:courseId', verifyToken, getCourseById);

// Crear nuevo curso
router.post('/', verifyToken, verifyRole('teacher', 'admin'), createCourse);

// Actualizar curso
router.put('/:courseId', verifyToken, verifyRole('teacher', 'admin'), updateCourse);

// Eliminar curso
router.delete('/:courseId', verifyToken, verifyRole('teacher', 'admin'), deleteCourse);

export default router;
