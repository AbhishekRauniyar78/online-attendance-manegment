import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Navbar = ({ user, onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-xl font-bold hover:text-blue-200 transition">
            📚 Attendance System
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <Link
                  to="/"
                  className="hover:text-blue-200 transition px-3 py-2 rounded hover:bg-blue-700"
                >
                  🏠 Home
                </Link>
                <Link
                  to={user.role === 'student' ? '/student/dashboard' : user.role === 'admin' ? '/admin/dashboard' : '/teacher/dashboard'}
                  className="hover:text-blue-200 transition px-3 py-2 rounded hover:bg-blue-700"
                >
                  Dashboard
                </Link>
                <div className="flex items-center gap-2 px-3 py-2 bg-blue-700 rounded">
                  <span className="text-sm font-medium">
                    {user.role === 'student' ? '👤' : user.role === 'admin' ? '🔐' : '👨‍🏫'} {user.name || user.username}
                  </span>
                  <span className="text-xs text-blue-200">
                    ({user.role === 'student' ? 'Student' : user.role === 'admin' ? 'Admin' : 'Teacher'})
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/"
                  className="hover:text-blue-200 transition px-3 py-2 rounded hover:bg-blue-700"
                >
                  🏠 Home
                </Link>
                <Link
                  to="/student/login"
                  className="hover:text-blue-200 transition px-4 py-2 rounded hover:bg-blue-700"
                >
                  Student Login
                </Link>
                <Link
                  to="/student/register"
                  className="hover:text-blue-200 transition px-4 py-2 rounded hover:bg-blue-700"
                >
                  Student Register
                </Link>
                <Link
                  to="/teacher/login"
                  className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded transition font-medium"
                >
                  Teacher Login
                </Link>
                <Link
                  to="/teacher/register"
                  className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded transition font-medium"
                >
                  Teacher Register
                </Link>
                <Link
                  to="/admin/login"
                  className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded transition font-medium"
                >
                  Admin Login
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded hover:bg-blue-700 transition"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-blue-500 pt-4">
            {user ? (
              <div className="flex flex-col gap-3">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-blue-200 transition px-3 py-2 rounded hover:bg-blue-700"
                >
                  🏠 Home
                </Link>
                <Link
                  to={user.role === 'student' ? '/student/dashboard' : user.role === 'admin' ? '/admin/dashboard' : '/teacher/dashboard'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-blue-200 transition px-3 py-2 rounded hover:bg-blue-700"
                >
                  📊 Dashboard
                </Link>
                <div className="px-3 py-2 bg-blue-700 rounded">
                  <div className="text-sm font-medium">
                    {user.role === 'student' ? '👤' : user.role === 'admin' ? '🔐' : '👨‍🏫'} {user.name || user.username}
                  </div>
                  <div className="text-xs text-blue-200">
                    {user.role === 'student' ? 'Student' : user.role === 'admin' ? 'Admin' : 'Teacher'}
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition font-medium text-left"
                >
                  🚪 Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-blue-200 transition px-4 py-2 rounded hover:bg-blue-700"
                >
                  🏠 Home
                </Link>
                <Link
                  to="/student/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-blue-200 transition px-4 py-2 rounded hover:bg-blue-700"
                >
                  👤 Student Login
                </Link>
                <Link
                  to="/student/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-blue-200 transition px-4 py-2 rounded hover:bg-blue-700"
                >
                  📝 Student Register
                </Link>
                <Link
                  to="/teacher/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded transition font-medium"
                >
                  👨‍🏫 Teacher Login
                </Link>
                <Link
                  to="/teacher/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded transition font-medium"
                >
                  ✏️ Teacher Register
                </Link>
                <Link
                  to="/admin/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded transition font-medium"
                >
                  🔐 Admin Login
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

