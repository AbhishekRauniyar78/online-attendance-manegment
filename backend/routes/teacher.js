import express from 'express';
import Teacher from '../models/Teacher.js';
import Student from '../models/Student.js';
import Attendance from '../models/Attendance.js';
import { authenticate, isTeacher } from '../middleware/auth.js';

const router = express.Router();

// Get teacher profile
router.get('/profile', authenticate, isTeacher, async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.user.id).populate('students', 'name roll dob');
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }
    res.json(teacher);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all students assigned to teacher
router.get('/students', authenticate, isTeacher, async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.user.id).populate('students', 'name roll dob');
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }
    res.json(teacher.students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Assign students to teacher
router.post('/assign-students', authenticate, isTeacher, async (req, res) => {
  try {
    const { studentIds } = req.body;
    const teacher = await Teacher.findById(req.user.id);

    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    // Verify all students exist
    const students = await Student.find({ _id: { $in: studentIds } });
    if (students.length !== studentIds.length) {
      return res.status(400).json({ message: 'Some students not found' });
    }

    // Update teacher's students
    teacher.students = studentIds;
    await teacher.save();

    // Update each student's teachers array
    await Student.updateMany(
      { _id: { $in: studentIds } },
      { $addToSet: { teachers: teacher._id } }
    );

    res.json({ message: 'Students assigned successfully', students });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get attendance statistics for teacher's students
router.get('/attendance/stats', authenticate, isTeacher, async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.user.id).populate('students');
    
    const stats = await Promise.all(
      teacher.students.map(async (student) => {
        const attendanceRecords = await Attendance.find({
          student: student._id,
          teacher: teacher._id
        });

        const totalDays = attendanceRecords.length;
        const presentDays = attendanceRecords.filter(a => a.status === 'present').length;
        const absentDays = totalDays - presentDays;
        const percentage = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(2) : 0;

        return {
          student: {
            id: student._id,
            name: student.name,
            roll: student.roll
          },
          totalDays,
          presentDays,
          absentDays,
          percentage: parseFloat(percentage)
        };
      })
    );

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all teachers
router.get('/', authenticate, async (req, res) => {
  try {
    const teachers = await Teacher.find().select('-password');
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

