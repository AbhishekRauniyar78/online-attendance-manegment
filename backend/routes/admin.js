import express from 'express';
import Student from '../models/Student.js';
import Teacher from '../models/Teacher.js';
import Attendance from '../models/Attendance.js';
import { authenticate, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// All routes require admin authentication
router.use(authenticate);
router.use(isAdmin);

// Get all students
router.get('/students', async (req, res) => {
  try {
    const students = await Student.find().select('-password').populate('teachers', 'name email subject');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single student
router.get('/students/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).select('-password').populate('teachers', 'name email subject');
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create student
router.post('/students', async (req, res) => {
  try {
    const { name, dob, roll, password } = req.body;

    if (!name || !dob || !roll || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingStudent = await Student.findOne({ roll });
    if (existingStudent) {
      return res.status(400).json({ message: 'Student with this roll number already exists' });
    }

    const student = new Student({ name, dob, roll, password });
    await student.save();

    const studentData = await Student.findById(student._id).select('-password');
    res.status(201).json(studentData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update student
router.put('/students/:id', async (req, res) => {
  try {
    const { name, dob, roll, password } = req.body;
    const updateData = {};

    if (name) updateData.name = name;
    if (dob) updateData.dob = dob;
    if (roll) {
      const existingStudent = await Student.findOne({ roll });
      if (existingStudent && existingStudent._id.toString() !== req.params.id) {
        return res.status(400).json({ message: 'Roll number already exists' });
      }
      updateData.roll = roll;
    }
    if (password) updateData.password = password;

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete student
router.delete('/students/:id', async (req, res) => {
  try {
    // Delete all attendance records for this student
    await Attendance.deleteMany({ student: req.params.id });

    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Remove student from teachers' student lists
    await Teacher.updateMany(
      { students: req.params.id },
      { $pull: { students: req.params.id } }
    );

    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all teachers
router.get('/teachers', async (req, res) => {
  try {
    const teachers = await Teacher.find().select('-password').populate('students', 'name roll dob');
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single teacher
router.get('/teachers/:id', async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id).select('-password').populate('students', 'name roll dob');
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }
    res.json(teacher);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create teacher
router.post('/teachers', async (req, res) => {
  try {
    const { name, email, subject, password } = req.body;

    if (!name || !email || !subject || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingTeacher = await Teacher.findOne({ email });
    if (existingTeacher) {
      return res.status(400).json({ message: 'Teacher with this email already exists' });
    }

    const teacher = new Teacher({ name, email, subject, password });
    await teacher.save();

    const teacherData = await Teacher.findById(teacher._id).select('-password');
    res.json(teacherData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update teacher
router.put('/teachers/:id', async (req, res) => {
  try {
    const { name, email, subject, password } = req.body;
    const updateData = {};

    if (name) updateData.name = name;
    if (email) {
      const existingTeacher = await Teacher.findOne({ email });
      if (existingTeacher && existingTeacher._id.toString() !== req.params.id) {
        return res.status(400).json({ message: 'Email already exists' });
      }
      updateData.email = email;
    }
    if (subject) updateData.subject = subject;
    if (password) updateData.password = password;

    const teacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    res.json(teacher);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete teacher
router.delete('/teachers/:id', async (req, res) => {
  try {
    // Delete all attendance records for this teacher
    await Attendance.deleteMany({ teacher: req.params.id });

    const teacher = await Teacher.findByIdAndDelete(req.params.id);
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    // Remove teacher from students' teacher lists
    await Student.updateMany(
      { teachers: req.params.id },
      { $pull: { teachers: req.params.id } }
    );

    res.json({ message: 'Teacher deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Assign students to teacher
router.post('/teachers/:id/assign-students', async (req, res) => {
  try {
    const { studentIds } = req.body;
    const teacher = await Teacher.findById(req.params.id);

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

    const updatedTeacher = await Teacher.findById(req.params.id).populate('students', 'name roll dob');
    res.json(updatedTeacher);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get dashboard stats
router.get('/dashboard/stats', async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalTeachers = await Teacher.countDocuments();
    const totalAttendance = await Attendance.countDocuments();
    const presentCount = await Attendance.countDocuments({ status: 'present' });
    const absentCount = await Attendance.countDocuments({ status: 'absent' });

    res.json({
      totalStudents,
      totalTeachers,
      totalAttendance,
      presentCount,
      absentCount,
      attendanceRate: totalAttendance > 0 ? ((presentCount / totalAttendance) * 100).toFixed(2) : 0
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

