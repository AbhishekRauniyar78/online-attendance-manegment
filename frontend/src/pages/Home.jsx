import { Link } from 'react-router-dom';

const Home = ({ user }) => {
  const features = [
    {
      icon: '👤',
      title: 'Student Portal',
      description: 'Students can register, login, and view their attendance statistics with detailed graphs and percentage calculations.',
      color: 'bg-blue-50 border-blue-200'
    },
    {
      icon: '👨‍🏫',
      title: 'Teacher Portal',
      description: 'Teachers can manage students, mark attendance, and view comprehensive analytics for all their assigned students.',
      color: 'bg-green-50 border-green-200'
    },
    {
      icon: '📊',
      title: 'Analytics & Reports',
      description: 'Interactive charts and graphs showing attendance trends, percentages, and detailed statistics for better insights.',
      color: 'bg-purple-50 border-purple-200'
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description: 'Fully responsive design that works seamlessly on desktop, tablet, and mobile devices for easy access anywhere.',
      color: 'bg-orange-50 border-orange-200'
    },
    {
      icon: '🔒',
      title: 'Secure Authentication',
      description: 'Secure JWT-based authentication system ensuring your data is protected and only accessible to authorized users.',
      color: 'bg-red-50 border-red-200'
    },
    {
      icon: '⚡',
      title: 'Real-time Updates',
      description: 'Instant attendance tracking and updates with real-time statistics and percentage calculations.',
      color: 'bg-yellow-50 border-yellow-200'
    }
  ];

  const stats = [
    { number: '100%', label: 'Secure' },
    { number: '24/7', label: 'Accessible' },
    { number: 'Easy', label: 'To Use' },
    { number: 'Fast', label: 'Performance' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-block mb-6">
            <span className="text-6xl md:text-8xl">📚</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Student Attendance Management System
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Streamline attendance tracking with our modern, user-friendly platform designed for students and teachers.
          </p>
          {!user ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/student/login"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition shadow-lg hover:shadow-xl"
              >
                👤 Student Login
              </Link>
              <Link
                to="/teacher/login"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition shadow-lg hover:shadow-xl"
              >
                👨‍🏫 Teacher Login
              </Link>
              <Link
                to="/admin/login"
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition shadow-lg hover:shadow-xl"
              >
                🔐 Admin Login
              </Link>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to={user.role === 'student' ? '/student/dashboard' : '/teacher/dashboard'}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition shadow-lg hover:shadow-xl"
              >
                Go to Dashboard →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 border-y border-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Key Features
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need for efficient attendance management in one place
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`${feature.color} border-2 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2`}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Simple steps to get started with attendance management
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="bg-white text-blue-600 rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-2">Register</h3>
              <p className="text-blue-100">
                Students and teachers can easily register with their credentials
              </p>
            </div>
            <div className="text-center">
              <div className="bg-white text-blue-600 rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-2">Assign</h3>
              <p className="text-blue-100">
                Teachers assign students to their classes for attendance tracking
              </p>
            </div>
            <div className="text-center">
              <div className="bg-white text-blue-600 rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-2">Track</h3>
              <p className="text-blue-100">
                Mark attendance and view detailed statistics with interactive graphs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="container mx-auto px-4 py-16 md:py-24">
          <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 md:p-12 text-center text-white shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of students and teachers already using our platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/student/register"
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg text-lg font-semibold transition shadow-lg hover:shadow-xl"
              >
                Register as Student
              </Link>
              <Link
                to="/teacher/register"
                className="bg-green-500 hover:bg-green-400 text-white px-8 py-4 rounded-lg text-lg font-semibold transition shadow-lg hover:shadow-xl"
              >
                Register as Teacher
              </Link>
              <Link
                to="/admin/login"
                className="bg-purple-500 hover:bg-purple-400 text-white px-8 py-4 rounded-lg text-lg font-semibold transition shadow-lg hover:shadow-xl"
              >
                Admin Portal
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">📚 Attendance System</h3>
              <p className="text-gray-400">
                Modern attendance management solution for educational institutions.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link to="/student/login" className="hover:text-white transition">
                    Student Login
                  </Link>
                </li>
                <li>
                  <Link to="/teacher/login" className="hover:text-white transition">
                    Teacher Login
                  </Link>
                </li>
                <li>
                  <Link to="/student/register" className="hover:text-white transition">
                    Student Register
                  </Link>
                </li>
                <li>
                  <Link to="/teacher/register" className="hover:text-white transition">
                    Teacher Register
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Features</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Real-time Attendance Tracking</li>
                <li>Interactive Analytics</li>
                <li>Secure Authentication</li>
                <li>Mobile Responsive</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Student Attendance Management System. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

