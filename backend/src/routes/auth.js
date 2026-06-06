import express from 'express';
import { login, register, logout, getCurrentUser, updatePassword } from '../controllers/authController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', login);
router.post('/register', register);
router.post('/logout', verifyToken, logout);
router.get('/me', verifyToken, getCurrentUser);
router.put('/password', verifyToken, updatePassword);

export default router;
