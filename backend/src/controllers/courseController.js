import { Course, User } from '../models/index.js';

export const getCoursesByTeacher = async (req, res) => {
  try {
    const teacherId = req.user.id;
    const semester = req.query.semester;

    let where = { teacherId };
    if (semester) {
      where.semester = semester;
    }

    const courses = await Course.findAll({
      where,
      include: [
        {
          model: User,
          as: 'teacher',
          attributes: ['id', 'firstName', 'lastName', 'email'],
        }
      ],
      order: [['createdAt', 'DESC']],
    });

    res.json({
      message: 'Courses retrieved successfully',
      data: courses,
      count: courses.length,
    });
  } catch (error) {
    console.error('Get courses error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findByPk(courseId, {
      include: [
        {
          model: User,
          as: 'teacher',
          attributes: ['id', 'firstName', 'lastName', 'email'],
        }
      ],
    });

    if (!course) {
      return res.status(404).json({
        error: {
          message: 'Course not found',
          status: 404,
        }
      });
    }

    // Verificar que el usuario sea el docente del curso
    if (course.teacherId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        error: {
          message: 'You do not have access to this course',
          status: 403,
        }
      });
    }

    res.json({
      message: 'Course retrieved successfully',
      data: course,
    });
  } catch (error) {
    console.error('Get course error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};

export const createCourse = async (req, res) => {
  try {
    const { code, name, description, credits, semester, program, schedule, maxStudents } = req.body;

    if (!code || !name || !semester) {
      return res.status(400).json({
        error: {
          message: 'Code, name, and semester are required',
          status: 400,
        }
      });
    }

    const course = await Course.create({
      code,
      name,
      description,
      credits: credits || 3,
      semester,
      program,
      teacherId: req.user.id,
      schedule,
      maxStudents,
    });

    res.status(201).json({
      message: 'Course created successfully',
      data: course,
    });
  } catch (error) {
    console.error('Create course error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};

export const updateCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { name, description, credits, schedule, maxStudents } = req.body;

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
          message: 'You do not have permission to update this course',
          status: 403,
        }
      });
    }

    await course.update({
      name: name || course.name,
      description: description || course.description,
      credits: credits || course.credits,
      schedule: schedule || course.schedule,
      maxStudents: maxStudents || course.maxStudents,
    });

    res.json({
      message: 'Course updated successfully',
      data: course,
    });
  } catch (error) {
    console.error('Update course error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};

export const deleteCourse = async (req, res) => {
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
          message: 'You do not have permission to delete this course',
          status: 403,
        }
      });
    }

    await course.destroy();

    res.json({
      message: 'Course deleted successfully',
    });
  } catch (error) {
    console.error('Delete course error:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        status: 500,
      }
    });
  }
};
