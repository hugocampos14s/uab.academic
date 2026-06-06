import User from './User.js';
import Course from './Course.js';
import Syllabus from './Syllabus.js';
import Grade from './Grade.js';
import ExitTicket from './ExitTicket.js';

// Definir asociaciones (relaciones entre modelos)

// Un usuario puede ser profesor de muchos cursos
User.hasMany(Course, { foreignKey: 'teacherId', as: 'courses' });
Course.belongsTo(User, { foreignKey: 'teacherId', as: 'teacher' });

// Un curso tiene un syllabus
Course.hasOne(Syllabus, { foreignKey: 'courseId' });
Syllabus.belongsTo(Course, { foreignKey: 'courseId' });

// Un curso tiene muchas calificaciones
Course.hasMany(Grade, { foreignKey: 'courseId' });
Grade.belongsTo(Course, { foreignKey: 'courseId' });

// Un estudiante tiene muchas calificaciones
User.hasMany(Grade, { foreignKey: 'studentId' });
Grade.belongsTo(User, { foreignKey: 'studentId', as: 'student' });

// Un curso tiene muchos tickets de salida
Course.hasMany(ExitTicket, { foreignKey: 'courseId' });
ExitTicket.belongsTo(Course, { foreignKey: 'courseId' });

// Un estudiante puede enviar muchos tickets de salida
User.hasMany(ExitTicket, { foreignKey: 'studentId' });
ExitTicket.belongsTo(User, { foreignKey: 'studentId', as: 'student' });

export { User, Course, Syllabus, Grade, ExitTicket };
