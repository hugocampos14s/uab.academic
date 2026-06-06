import express from 'express';
import { createExitTicket, getExitTicketsByStudent, getExitTicketsByCourse, getExitTicketAnalysis, exportExitTicketsCSV } from '../controllers/exitTicketController.js';
import { verifyToken, verifyRole } from '../middleware/auth.js';

const router = express.Router();

// Crear ticket de salida (estudiante)
router.post('/', verifyToken, verifyRole('student', 'teacher', 'admin'), createExitTicket);

// Obtener tickets de salida del estudiante autenticado
router.get('/my-tickets', verifyToken, verifyRole('student'), getExitTicketsByStudent);

// Obtener todos los tickets de salida de un curso (docente)
router.get('/course/:courseId', verifyToken, getExitTicketsByCourse);

// Obtener análisis de tickets de salida de un curso (docente)
router.get('/course/:courseId/analysis', verifyToken, getExitTicketAnalysis);

// Exportar tickets de salida a CSV (docente)
router.get('/course/:courseId/export', verifyToken, exportExitTicketsCSV);

export default router;
