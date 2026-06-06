import { Grade, Course, User } from '../models/index.js';
import { Op } from 'sequelize';

export const getGradesByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    const course = await Course.findByPk(courseId);
    if (!course) {
      return res.status(404).json({
        error: {
          message: 'Course not found',
          status: 404,
        }
      });
    }

    if (course.teacherId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        error: {
          message: 'You do not have access to this course grades',
          status: 403,
        }
      });
    }

    const grades = await Grade.findAll({
      where: { courseId },
      include: [
        {
          model: User,
          as: 'student',
          attributes: ['id', 'firstName', 'lastName', 'email', 'carneNumber'],
        }
      ],
      order: [['createdAt', 'ASC']],
    });

    // Agrupar calificaciones por estudiante
    const gradesByStudent = {};
    grades.forEach(grade => {
      const studentId = grade.studentId;
      if (!gradesByStudent[studentId]) {
        gradesByStudent[studentId] = {
          student: grade.student,
          grades: [],
          finalGrade: 0,
        };
      }
      gradesByStudent[studentId].grades.push(grade);
    });

    // Calcular promedio final por estudiante
    Object.values(gradesByStudent).forEach(studentData => {
      const totalWeight = studentData.grades.reduce((sum, g) => sum + (g.weight || 1), 0);
      const weightedSum = studentData.grades.reduce((sum, g) => sum + (g.score * (g.weight || 1)), 0);
      studentData.finalGrade = totalWeight > 0 ? (weightedSum / totalWeight).toFixed(2) : 0;
    });

    res.json({
      message: 'Grades retrieved successfully',
      courseId,
      data: gradesByStudent,
    });
  } catch (error) {
    console.error('Get grades error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};

export const createGrade = async (req, res) => {
  try {
    const { courseId, studentId, activityName, activityType, score, weight, feedback, dueDate, submissionDate } = req.body;

    if (!courseId || !studentId || !activityName || score === undefined) {
      return res.status(400).json({
        error: {
          message: 'Course ID, student ID, activity name, and score are required',
          status: 400,
        }
      });
    }

    const course = await Course.findByPk(courseId);
    if (!course) {
      return res.status(404).json({
        error: {
          message: 'Course not found',
          status: 404,
        }
      });
    }

    if (course.teacherId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        error: {
          message: 'You do not have permission to grade in this course',
          status: 403,
        }
      });
    }

    const isLate = submissionDate && dueDate && submissionDate > dueDate;

    const grade = await Grade.create({
      courseId,
      studentId,
      activityName,
      activityType: activityType || 'homework',
      score,
      weight: weight || 1.0,
      feedback,
      dueDate,
      submissionDate,
      isLate,
    });

    res.status(201).json({
      message: 'Grade created successfully',
      data: grade,
    });
  } catch (error) {
    console.error('Create grade error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};

export const updateGrade = async (req, res) => {
  try {
    const { gradeId } = req.params;
    const { score, feedback, activityName } = req.body;

    const grade = await Grade.findByPk(gradeId, {
      include: [{ model: Course }]
    });

    if (!grade) {
      return res.status(404).json({
        error: {
          message: 'Grade not found',
          status: 404,
        }
      });
    }

    if (grade.Course.teacherId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        error: {
          message: 'You do not have permission to update this grade',
          status: 403,
        }
      });
    }

    await grade.update({
      score: score !== undefined ? score : grade.score,
      feedback: feedback || grade.feedback,
      activityName: activityName || grade.activityName,
    });

    res.json({
      message: 'Grade updated successfully',
      data: grade,
    });
  } catch (error) {
    console.error('Update grade error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};

export const deleteGrade = async (req, res) => {
  try {
    const { gradeId } = req.params;
    const grade = await Grade.findByPk(gradeId, {
      include: [{ model: Course }]
    });

    if (!grade) {
      return res.status(404).json({
        error: {
          message: 'Grade not found',
          status: 404,
        }
      });
    }

    if (grade.Course.teacherId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        error: {
          message: 'You do not have permission to delete this grade',
          status: 403,
        }
      });
    }

    await grade.destroy();

    res.json({
      message: 'Grade deleted successfully',
    });
  } catch (error) {
    console.error('Delete grade error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};

export const getFinalGradesByStudent = async (req, res) => {
  try {
    const { courseId, studentId } = req.params;

    const course = await Course.findByPk(courseId);
    if (!course) {
      return res.status(404).json({
        error: {
          message: 'Course not found',
          status: 404,
        }
      });
    }

    const grades = await Grade.findAll({
      where: { courseId, studentId },
    });

    // Calcular promedio final
    const totalWeight = grades.reduce((sum, g) => sum + (g.weight || 1), 0);
    const weightedSum = grades.reduce((sum, g) => sum + (g.score * (g.weight || 1)), 0);
    const finalGrade = totalWeight > 0 ? (weightedSum / totalWeight).toFixed(2) : 0;

    res.json({
      message: 'Final grade calculated',
      courseId,
      studentId,
      finalGrade,
      grades: grades.map(g => ({
        activityName: g.activityName,
        score: g.score,
        weight: g.weight,
      })),
    });
  } catch (error) {
    console.error('Get final grade error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};
