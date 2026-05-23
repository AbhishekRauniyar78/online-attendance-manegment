import express from 'express';
import Attendance from '../models/Attendance.js';
import Teacher from '../models/Teacher.js';
import Student from '../models/Student.js';
import { authenticate, isTeacher } from '../middleware/auth.js';

const router = express.Router();

// Mark attendance (Teacher only)
router.post('/mark', authenticate, isTeacher, async (req, res) => {
  try {
    const { studentId, date, status } = req.body;
    const teacherId = req.user.id;

    const teacher = await Teacher.findById(teacherId);
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    // Check if student is assigned to teacher
    if (!teacher.students.includes(studentId)) {
      return res.status(403).json({ message: 'Student not assigned to this teacher' });
    }

    const attendanceDate = date ? new Date(date) : new Date();
    attendanceDate.setHours(0, 0, 0, 0);

    // Check if attendance already marked for this date
    const existing = await Attendance.findOne({
      student: studentId,
      teacher: teacherId,
      date: attendanceDate
    });

    if (existing) {
      existing.status = status;
      existing.subject = teacher.subject;
      await existing.save();
      return res.json({ message: 'Attendance updated', attendance: existing });
    }

    const attendance = new Attendance({
      student: studentId,
      teacher: teacherId,
      date: attendanceDate,
      status,
      subject: teacher.subject
    });

    await attendance.save();
    res.status(201).json({ message: 'Attendance marked', attendance });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Attendance already marked for this date' });
    }
    res.status(500).json({ message: error.message });
  }
});

// Mark attendance for multiple students
router.post('/mark-multiple', authenticate, isTeacher, async (req, res) => {
  try {
    const { students, date } = req.body; // students: [{studentId, status}]
    const teacherId = req.user.id;

    const teacher = await Teacher.findById(teacherId);
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    const attendanceDate = date ? new Date(date) : new Date();
    attendanceDate.setHours(0, 0, 0, 0);

    const results = await Promise.all(
      students.map(async ({ studentId, status }) => {
        if (!teacher.students.includes(studentId)) {
          return { studentId, error: 'Student not assigned to this teacher' };
        }

        try {
          const existing = await Attendance.findOne({
            student: studentId,
            teacher: teacherId,
            date: attendanceDate
          });

          if (existing) {
            existing.status = status;
            existing.subject = teacher.subject;
            await existing.save();
            return { studentId, attendance: existing };
          }

          const attendance = new Attendance({
            student: studentId,
            teacher: teacherId,
            date: attendanceDate,
            status,
            subject: teacher.subject
          });

          await attendance.save();
          return { studentId, attendance };
        } catch (error) {
          return { studentId, error: error.message };
        }
      })
    );

    res.json({ message: 'Attendance marked for multiple students', results });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get attendance records
router.get('/', authenticate, async (req, res) => {
  try {
    const { studentId, teacherId, startDate, endDate } = req.query;
    let query = {};

    if (studentId) query.student = studentId;
    if (teacherId) query.teacher = teacherId;
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const attendance = await Attendance.find(query)
      .populate('student', 'name roll')
      .populate('teacher', 'name subject')
      .sort({ date: -1 });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

