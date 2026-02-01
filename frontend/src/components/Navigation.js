import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Navigation.css';

const Navigation = ({ onLogout, userRole, userName, userEmail }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1>🎟️ Ticket System</h1>
          <span className="navbar-subtitle">Support Portal</span>
        </div>
        <div className="navbar-user">
          <div className="account-chip">
            <div className="account-avatar">{(userName || userEmail || 'U').charAt(0).toUpperCase()}</div>
            <div className="account-info">
              <span className="account-name">{userName || userEmail || 'Account'}</span>
              <span className="user-role">{userRole === 'employee' ? '👤 Employee' : '🛠️ Agent'}</span>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
