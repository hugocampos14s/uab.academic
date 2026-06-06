import { ExitTicket, Course, User } from '../models/index.js';
import { Op } from 'sequelize';

export const createExitTicket = async (req, res) => {
  try {
    const { courseId, classDate, classTitle, whatLearned, difficultParts, questionsForNextClass, satisfactionRating, additionalComments } = req.body;

    if (!courseId || !classDate) {
      return res.status(400).json({
        error: {
          message: 'Course ID and class date are required',
          status: 400,
        }
      });
    }

    const exitTicket = await ExitTicket.create({
      courseId,
      studentId: req.user.id,
      classDate: new Date(classDate),
      classTitle,
      whatLearned,
      difficultParts,
      questionsForNextClass,
      satisfactionRating,
      additionalComments,
      status: 'submitted',
      submittedAt: new Date(),
    });

    res.status(201).json({
      message: 'Exit ticket submitted successfully',
      data: exitTicket,
    });
  } catch (error) {
    console.error('Create exit ticket error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};

export const getExitTicketsByStudent = async (req, res) => {
  try {
    const studentId = req.user.id;
    const { courseId } = req.query;

    let where = { studentId };
    if (courseId) {
      where.courseId = courseId;
    }

    const exitTickets = await ExitTicket.findAll({
      where,
      include: [
        {
          model: Course,
          attributes: ['id', 'name', 'code'],
        }
      ],
      order: [['classDate', 'DESC']],
    });

    res.json({
      message: 'Exit tickets retrieved successfully',
      data: exitTickets,
      count: exitTickets.length,
    });
  } catch (error) {
    console.error('Get exit tickets error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};

export const getExitTicketsByCourse = async (req, res) => {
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
          message: 'You do not have access to these exit tickets',
          status: 403,
        }
      });
    }

    const exitTickets = await ExitTicket.findAll({
      where: { courseId },
      include: [
        {
          model: User,
          as: 'student',
          attributes: ['id', 'firstName', 'lastName', 'email', 'carneNumber'],
        }
      ],
      order: [['classDate', 'DESC']],
    });

    // Agrupar por clase
    const ticketsByClass = {};
    exitTickets.forEach(ticket => {
      const classDate = ticket.classDate.toISOString().split('T')[0];
      if (!ticketsByClass[classDate]) {
        ticketsByClass[classDate] = {
          classDate,
          classTitle: ticket.classTitle,
          totalResponses: 0,
          avgSatisfaction: 0,
          tickets: [],
        };
      }
      ticketsByClass[classDate].tickets.push(ticket);
      ticketsByClass[classDate].totalResponses += 1;
    });

    // Calcular satisfacción promedio por clase
    Object.values(ticketsByClass).forEach(classData => {
      const satisfactionRatings = classData.tickets.map(t => t.satisfactionRating).filter(r => r !== null);
      if (satisfactionRatings.length > 0) {
        classData.avgSatisfaction = (satisfactionRatings.reduce((a, b) => a + b, 0) / satisfactionRatings.length).toFixed(2);
      }
    });

    res.json({
      message: 'Exit tickets retrieved successfully',
      courseId,
      data: ticketsByClass,
      totalClasses: Object.keys(ticketsByClass).length,
    });
  } catch (error) {
    console.error('Get exit tickets by course error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};

export const getExitTicketAnalysis = async (req, res) => {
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
          message: 'You do not have access to this analysis',
          status: 403,
        }
      });
    }

    const exitTickets = await ExitTicket.findAll({
      where: { courseId, status: 'submitted' },
    });

    // Análisis de satisfacción
    const satisfactionRatings = exitTickets.map(t => t.satisfactionRating).filter(r => r !== null);
    const avgSatisfaction = satisfactionRatings.length > 0
      ? (satisfactionRatings.reduce((a, b) => a + b, 0) / satisfactionRatings.length).toFixed(2)
      : 0;

    // Contar respuestas por pregunta
    const analysis = {
      totalResponses: exitTickets.length,
      avgSatisfaction,
      respondedToWhatLearned: exitTickets.filter(t => t.whatLearned).length,
      respondedToDifficultParts: exitTickets.filter(t => t.difficultParts).length,
      respondedToQuestions: exitTickets.filter(t => t.questionsForNextClass).length,
      respondedToComments: exitTickets.filter(t => t.additionalComments).length,
      satisfactionDistribution: {
        excellent: exitTickets.filter(t => t.satisfactionRating >= 9).length,
        good: exitTickets.filter(t => t.satisfactionRating >= 7 && t.satisfactionRating < 9).length,
        average: exitTickets.filter(t => t.satisfactionRating >= 5 && t.satisfactionRating < 7).length,
        poor: exitTickets.filter(t => t.satisfactionRating < 5).length,
      },
    };

    res.json({
      message: 'Exit ticket analysis retrieved successfully',
      courseId,
      data: analysis,
    });
  } catch (error) {
    console.error('Get exit ticket analysis error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};

export const exportExitTicketsCSV = async (req, res) => {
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
          message: 'You do not have permission to export these tickets',
          status: 403,
        }
      });
    }

    const exitTickets = await ExitTicket.findAll({
      where: { courseId },
      include: [
        {
          model: User,
          as: 'student',
          attributes: ['firstName', 'lastName', 'email'],
        }
      ],
    });

    // Crear CSV
    let csv = 'Date,Student Name,Email,What Learned,Difficult Parts,Questions,Satisfaction,Comments\n';
    exitTickets.forEach(ticket => {
      const date = new Date(ticket.classDate).toISOString().split('T')[0];
      const studentName = `${ticket.student.firstName} ${ticket.student.lastName}`;
      const row = [
        date,
        studentName,
        ticket.student.email,
        `"${ticket.whatLearned || ''}"`,
        `"${ticket.difficultParts || ''}"`,
        `"${ticket.questionsForNextClass || ''}"`,
        ticket.satisfactionRating || '',
        `"${ticket.additionalComments || ''}"`,
      ].join(',');
      csv += row + '\n';
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="exit-tickets-${courseId}-${Date.now()}.csv"`);
    res.send(csv);
  } catch (error) {
    console.error('Export exit tickets error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};
