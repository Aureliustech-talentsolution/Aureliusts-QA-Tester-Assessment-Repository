import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Header = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div>
        <h1>Task Manager</h1>
        <nav style={{ marginTop: '0.5rem' }}>
          <button
            className={`btn ${location.pathname === '/' ? 'btn-secondary' : 'btn-primary'}`}
            onClick={() => handleNavigation('/')}
            style={{ marginRight: '0.5rem' }}
          >
            Dashboard
          </button>
          <button
            className={`btn ${location.pathname === '/tasks' ? 'btn-secondary' : 'btn-primary'}`}
            onClick={() => handleNavigation('/tasks')}
          >
            Tasks
          </button>
        </nav>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span>Welcome, {user.username}!</span>
        <button className="btn btn-secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;