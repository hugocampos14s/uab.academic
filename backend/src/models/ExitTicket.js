import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const ExitTicket = sequelize.define('ExitTicket', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  courseId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  studentId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  classDate: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  classTitle: {
    type: DataTypes.STRING,
    allowNull: true, // Tema de la clase (tema específico cubierto)
  },
  // Respuesta a: ¿Qué aprendiste hoy?
  whatLearned: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  // Respuesta a: ¿Qué parte de la clase te resultó difícil de comprender?
  difficultParts: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  // Respuesta a: ¿Tienes algunas preguntas que te gustaría que se respondiera la siguiente clase?
  questionsForNextClass: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  // Respuesta a: Mi satisfacción con la clase fue (escala 1-10)
  satisfactionRating: {
    type: DataTypes.INTEGER,
    validate: {
      min: 1,
      max: 10,
    },
    allowNull: true,
  },
  // Respuesta a: Comentarios adicionales
  additionalComments: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM('draft', 'submitted'),
    defaultValue: 'draft',
  },
  submittedAt: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  timestamps: true,
  tableName: 'exit_tickets',
  indexes: [
    {
      fields: ['courseId', 'studentId', 'classDate'],
      unique: false,
    },
  ],
});

export default ExitTicket;
