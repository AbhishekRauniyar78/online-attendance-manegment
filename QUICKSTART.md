# Quick Start Guide

## Step-by-Step Setup

### 1. Install MongoDB
Make sure MongoDB is installed and running on your system.
- Windows: Download from https://www.mongodb.com/try/download/community
- Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example if exists, or create new)
# Add these lines:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendance_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Start backend server
npm run dev
```

Backend should now be running on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start frontend development server
npm run dev
```

Frontend should now be running on `http://localhost:3000`

### 4. Access the Application

Open your browser and go to: `http://localhost:3000`

## First Steps

1. **Register as a Teacher**:
   - Click "Teacher Login" → "Register here"
   - Fill in: Name, Email, Subject, Password
   - You'll be logged in automatically

2. **Register Students**:
   - Logout (if logged in)
   - Click "Student Login" → "Register here"
   - Fill in: Name, Date of Birth, Roll Number, Password
   - Register multiple students as needed

3. **Assign Students to Teacher**:
   - Login as a teacher
   - Click "Assign Students" button
   - Select students from the list
   - Click "Assign Selected"

4. **Mark Attendance**:
   - As a teacher, select a date
   - Check/uncheck students for present/absent
   - Click "Mark Attendance"

5. **View Attendance**:
   - Students can login and see their attendance dashboard
   - Teachers can see statistics for all their students

## Troubleshooting

- **MongoDB Connection Error**: Make sure MongoDB is running
- **Port Already in Use**: Change PORT in backend/.env file
- **CORS Errors**: Make sure backend is running on port 5000
- **Module Not Found**: Run `npm install` in both backend and frontend folders

