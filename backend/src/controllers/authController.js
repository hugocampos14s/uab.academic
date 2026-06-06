import { User } from '../models/index.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
      firstName: user.firstName,
      lastName: user.lastName,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '24h' }
  );
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: {
          message: 'Email and password are required',
          status: 400,
        }
      });
    }

    const user = await User.findOne({ where: { email } });

    if (!user || !user.validatePassword(password)) {
      return res.status(401).json({
        error: {
          message: 'Invalid email or password',
          status: 401,
        }
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        error: {
          message: 'User account is deactivated',
          status: 403,
        }
      });
    }

    // Actualizar último login
    await user.update({ lastLogin: new Date() });

    const token = generateToken(user);

    res.json({
      message: 'Login successful',
      token,
      user: user.toJSON(),
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};

export const register = async (req, res) => {
  try {
    const { firstName, lastName, email, password, role, carneNumber } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({
        error: {
          message: 'First name, last name, email, and password are required',
          status: 400,
        }
      });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({
        error: {
          message: 'Email already registered',
          status: 409,
        }
      });
    }

    const user = await User.create({
      firstName,
      lastName,
      email,
      password,
      role: role || 'student',
      carneNumber: carneNumber || null,
    });

    const token = generateToken(user);

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: user.toJSON(),
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};

export const logout = (req, res) => {
  // En JWT, el logout se maneja del lado del cliente eliminando el token
  // El servidor puede opcionalmente mantener un blacklist si es necesario
  res.json({
    message: 'Logout successful',
  });
};

export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id);
    if (!user) {
      return res.status(404).json({
        error: {
          message: 'User not found',
          status: 404,
        }
      });
    }

    res.json({
      user: user.toJSON(),
    });
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};

export const updatePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        error: {
          message: 'Current password and new password are required',
          status: 400,
        }
      });
    }

    const user = await User.findByPk(req.user.id);

    if (!user.validatePassword(currentPassword)) {
      return res.status(401).json({
        error: {
          message: 'Current password is incorrect',
          status: 401,
        }
      });
    }

    await user.update({ password: newPassword });

    res.json({
      message: 'Password updated successfully',
    });
  } catch (error) {
    console.error('Update password error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};
