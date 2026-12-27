import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, GraduationCap, Code, Briefcase } from 'lucide-react';

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: GraduationCap },
    { path: '/quiz', label: 'Quiz', icon: Code },
    { path: '/ai-tests', label: 'AI Tests', icon: Code },
  ];

  const rolePages = {
    student: [{ path: '/student-progress', label: 'Progress', icon: GraduationCap }],
    developer: [{ path: '/developer-analytics', label: 'Analytics', icon: Briefcase }],
    recruiter: [{ path: '/recruiter-dashboard', label: 'Recruiter', icon: Briefcase }],
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span style={{ color: '#3b82f6' }}>Skill</span>lence
      </div>
      <div className="navbar-nav">
        {navItems.map((item) => (
          <Link key={item.path} to={item.path} className="nav-link">
            {item.icon ? <item.icon size={16} /> : null} {item.label}
          </Link>
        ))}
        {rolePages[user?.role]?.map((item) => (
          <Link key={item.path} to={item.path} className="nav-link">
            {item.icon ? <item.icon size={16} /> : null} {item.label}
          </Link>
        ))}
        {user?.role === 'admin' && (
          <Link to="/admin-quiz" className="nav-link">
            <Briefcase size={16} /> Admin
          </Link>
        )}
        <button
          className="btn-danger"
          onClick={() => { logout(); navigate('/'); }}
          style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
