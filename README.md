# Student Attendance System

A comprehensive online student attendance management system built with MERN stack (MongoDB, Express, React, Node.js) using Vite and Tailwind CSS.

## Features

- **Student Registration/Login**: Students can register and login using Name, Date of Birth, and Roll Number
- **Teacher Registration/Login**: Teachers can register and login using Name, Email ID, and Subject
- **Admin Portal**: Admin can login and manage all students and teachers with full CRUD operations
- **Student-Teacher Assignment**: Teachers can assign students to their classes
- **Attendance Management**: Teachers can mark attendance for their assigned students
- **Student Dashboard**: 
  - View overall attendance percentage
  - View attendance statistics by teacher
  - Interactive graphs showing attendance trends over time
- **Teacher Dashboard**:
  - View all assigned students
  - Mark attendance for multiple students at once
  - View attendance statistics and analytics
  - Graph view of student attendance percentages
- **Admin Dashboard**:
  - View system-wide statistics (total students, teachers, attendance records)
  - Manage Students: Create, Read, Update, Delete student records
  - Manage Teachers: Create, Read, Update, Delete teacher records
  - Assign students to teachers
  - View comprehensive analytics

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Recharts
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)

## Project Structure

```
bolt1/
├── backend/
│   ├── models/          # MongoDB models (Student, Teacher, Attendance)
│   ├── routes/          # API routes
│   ├── middleware/      # Authentication middleware
│   └── server.js        # Express server
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── utils/       # Utility functions
│   │   └── App.jsx      # Main app component
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendance_db
JWT_SECRET=your_secret_key_here
```

4. Create the default admin user:
```bash
npm run create-admin
```
This will create an admin with:
- Username: `admin`
- Email: `admin@attendance.com`
- Password: `admin123`

**⚠️ Important**: Change the default password after first login!

5. Start the backend server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Usage

1. **Student Registration**: 
   - Go to `/student/register`
   - Fill in Name, Date of Birth, Roll Number, and Password
   - After registration, you'll be logged in automatically

2. **Teacher Registration**:
   - Go to `/teacher/register`
   - Fill in Name, Email, Subject, and Password
   - After registration, you'll be logged in automatically

3. **Assign Students to Teacher**:
   - Login as a teacher
   - Click "Assign Students" button
   - Select students from the list
   - Click "Assign Selected"

4. **Mark Attendance**:
   - Login as a teacher
   - Select a date
   - Check/uncheck students for present/absent
   - Click "Mark Attendance"

5. **View Attendance**:
   - Students can view their attendance statistics and graphs in their dashboard
   - Teachers can view attendance statistics for all their students

## API Endpoints

### Authentication
- `POST /api/auth/student/register` - Student registration
- `POST /api/auth/student/login` - Student login
- `POST /api/auth/teacher/register` - Teacher registration
- `POST /api/auth/teacher/login` - Teacher login
- `POST /api/auth/admin/login` - Admin login

### Students
- `GET /api/students/profile` - Get student profile
- `GET /api/students/attendance/stats` - Get attendance statistics

### Teachers
- `GET /api/teachers/profile` - Get teacher profile
- `GET /api/teachers/students` - Get assigned students
- `POST /api/teachers/assign-students` - Assign students to teacher
- `GET /api/teachers/attendance/stats` - Get attendance statistics

### Attendance
- `POST /api/attendance/mark` - Mark attendance for a single student
- `POST /api/attendance/mark-multiple` - Mark attendance for multiple students
- `GET /api/attendance` - Get attendance records

### Admin (Requires Admin Authentication)
- `GET /api/admin/students` - Get all students
- `GET /api/admin/students/:id` - Get single student
- `POST /api/admin/students` - Create student
- `PUT /api/admin/students/:id` - Update student
- `DELETE /api/admin/students/:id` - Delete student
- `GET /api/admin/teachers` - Get all teachers
- `GET /api/admin/teachers/:id` - Get single teacher
- `POST /api/admin/teachers` - Create teacher
- `PUT /api/admin/teachers/:id` - Update teacher
- `DELETE /api/admin/teachers/:id` - Delete teacher
- `POST /api/admin/teachers/:id/assign-students` - Assign students to teacher
- `GET /api/admin/dashboard/stats` - Get dashboard statistics

## Notes

- Make sure MongoDB is running before starting the backend server
- JWT tokens are stored in localStorage
- Attendance can only be marked once per day per student per teacher
- All dates are stored in UTC format

