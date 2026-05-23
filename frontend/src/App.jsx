import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import StudentLogin from './pages/StudentLogin';
import StudentRegister from './pages/StudentRegister';
import TeacherLogin from './pages/TeacherLogin';
import TeacherRegister from './pages/TeacherRegister';
import AdminLogin from './pages/AdminLogin';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Home from './pages/Home';
import Navbar from './components/Navbar';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <Router>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home user={user} />} />
        <Route path="/student/login" element={!user ? <StudentLogin onLogin={handleLogin} /> : <Navigate to="/student/dashboard" />} />
        <Route path="/student/register" element={!user ? <StudentRegister onLogin={handleLogin} /> : <Navigate to="/student/dashboard" />} />
        <Route path="/student/dashboard" element={user?.role === 'student' ? <StudentDashboard user={user} /> : <Navigate to="/student/login" />} />
        <Route path="/teacher/login" element={!user ? <TeacherLogin onLogin={handleLogin} /> : <Navigate to="/teacher/dashboard" />} />
        <Route path="/teacher/register" element={!user ? <TeacherRegister onLogin={handleLogin} /> : <Navigate to="/teacher/dashboard" />} />
        <Route path="/teacher/dashboard" element={user?.role === 'teacher' ? <TeacherDashboard user={user} /> : <Navigate to="/teacher/login" />} />
        <Route path="/admin/login" element={!user ? <AdminLogin onLogin={handleLogin} /> : <Navigate to="/admin/dashboard" />} />
        <Route path="/admin/dashboard" element={user?.role === 'admin' ? <AdminDashboard user={user} /> : <Navigate to="/admin/login" />} />
      </Routes>
    </Router>
  );
}

export default App;

