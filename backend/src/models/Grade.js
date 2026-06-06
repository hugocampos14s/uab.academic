import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Grade = sequelize.define('Grade', {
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
  activityName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  activityType: {
    type: DataTypes.ENUM('homework', 'quiz', 'exam', 'participation', 'project', 'other'),
    defaultValue: 'homework',
  },
  score: {
    type: DataTypes.FLOAT,
    allowNull: false,
    validate: {
      min: 0,
      max: 100,
    },
  },
  weight: {
    type: DataTypes.FLOAT, // Peso en el promedio final (0-1)
    defaultValue: 1.0,
  },
  feedback: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  dueDate: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  submissionDate: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  isLate: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  gradeDate: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  notes: {
    type: DataTypes.TEXT,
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
  tableName: 'grades',
  indexes: [
    {
      fields: ['courseId', 'studentId'],
      unique: false,
    },
  ],
});

export default Grade;
