import express from 'express';
import Student from '../models/Student.js';
import Attendance from '../models/Attendance.js';
import { authenticate, isStudent } from '../middleware/auth.js';

const router = express.Router();

// Get student profile
router.get('/profile', authenticate, isStudent, async (req, res) => {
  try {
    const student = await Student.findById(req.user.id).populate('teachers', 'name email subject');
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get student attendance statistics
router.get('/attendance/stats', authenticate, isStudent, async (req, res) => {
  try {
    const studentId = req.user.id;
    const { teacherId } = req.query;

    let query = { student: studentId };
    if (teacherId) {
      query.teacher = teacherId;
    }

    const attendanceRecords = await Attendance.find(query).populate('teacher', 'name subject');

    const totalDays = attendanceRecords.length;
    const presentDays = attendanceRecords.filter(a => a.status === 'present').length;
    const absentDays = totalDays - presentDays;
    const percentage = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(2) : 0;

    // Group by teacher
    const byTeacher = {};
    attendanceRecords.forEach(record => {
      const teacherId = record.teacher._id.toString();
      if (!byTeacher[teacherId]) {
        byTeacher[teacherId] = {
          teacher: record.teacher,
          total: 0,
          present: 0,
          absent: 0
        };
      }
      byTeacher[teacherId].total++;
      if (record.status === 'present') {
        byTeacher[teacherId].present++;
      } else {
        byTeacher[teacherId].absent++;
      }
    });

    Object.keys(byTeacher).forEach(teacherId => {
      const stats = byTeacher[teacherId];
      stats.percentage = stats.total > 0 ? ((stats.present / stats.total) * 100).toFixed(2) : 0;
    });

    // Get attendance by date for graph
    const attendanceByDate = attendanceRecords
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .map(record => ({
        date: record.date.toISOString().split('T')[0],
        status: record.status,
        subject: record.subject
      }));

    res.json({
      overall: {
        totalDays,
        presentDays,
        absentDays,
        percentage: parseFloat(percentage)
      },
      byTeacher: Object.values(byTeacher),
      attendanceByDate
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all students (for admin/teacher use)
router.get('/', authenticate, async (req, res) => {
  try {
    const students = await Student.find().select('-password');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

