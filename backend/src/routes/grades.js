import express from 'express';
import { getGradesByCourse, createGrade, updateGrade, deleteGrade, getFinalGradesByStudent } from '../controllers/gradeController.js';
import { verifyToken, verifyRole } from '../middleware/auth.js';

const router = express.Router();

// Obtener todas las calificaciones de un curso
router.get('/course/:courseId', verifyToken, getGradesByCourse);

// Obtener calificación final de un estudiante en un curso
router.get('/course/:courseId/student/:studentId', verifyToken, getFinalGradesByStudent);

// Crear nueva calificación
router.post('/', verifyToken, verifyRole('teacher', 'admin'), createGrade);

// Actualizar calificación
router.put('/:gradeId', verifyToken, verifyRole('teacher', 'admin'), updateGrade);

// Eliminar calificación
router.delete('/:gradeId', verifyToken, verifyRole('teacher', 'admin'), deleteGrade);

export default router;
