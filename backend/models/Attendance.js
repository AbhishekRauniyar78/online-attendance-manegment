import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Teacher',
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['present', 'absent'],
    required: true
  },
  subject: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

// Index to prevent duplicate attendance entries
attendanceSchema.index({ student: 1, teacher: 1, date: 1 }, { unique: true });

export default mongoose.model('Attendance', attendanceSchema);

