import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Syllabus = sequelize.define('Syllabus', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  courseId: {
    type: DataTypes.UUID,
    allowNull: false,
    unique: true,
  },
  courseName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  courseCode: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  generalObjectives: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  specificObjectives: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  contentDescription: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  evaluationCriteria: {
    type: DataTypes.JSON, // Array of evaluation methods
    allowNull: true,
  },
  bibliography: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  resources: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  methodologyNotes: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  competencies: {
    type: DataTypes.JSON, // Array of competencies
    allowNull: true,
  },
  content: {
    type: DataTypes.TEXT, // Rich text content (HTML or Markdown)
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM('draft', 'published', 'archived'),
    defaultValue: 'draft',
  },
  lastModified: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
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
  tableName: 'syllabi',
});

export default Syllabus;
