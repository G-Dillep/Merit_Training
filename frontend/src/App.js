import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import PrivateRoute from './components/PrivateRoute';
import Navigation from './components/Navigation';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    const role = localStorage.getItem('user_role');
    const name = localStorage.getItem('user_name') || '';
    const email = localStorage.getItem('user_email') || '';
    if (token && role) {
      setIsAuthenticated(true);
      setUserRole(role);
      setUserName(name);
      setUserEmail(email);
    }
  }, []);

  const handleLogin = (token, role, email, name = '') => {
    const resolvedName = name || localStorage.getItem('user_name') || '';
    localStorage.setItem('access_token', token);
    localStorage.setItem('user_role', role);
    localStorage.setItem('user_email', email || '');
    localStorage.setItem('user_name', resolvedName);
    setIsAuthenticated(true);
    setUserRole(role);
    setUserEmail(email || '');
    setUserName(resolvedName);
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_name');
    setIsAuthenticated(false);
    setUserRole(null);
    setUserEmail('');
    setUserName('');
  };

  return (
    <Router>
      <div className="App">
        {isAuthenticated && (
          <Navigation
            onLogout={handleLogout}
            userRole={userRole}
            userName={userName}
            userEmail={userEmail}
          />
        )}
        <Routes>
          <Route 
            path="/login" 
            element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />} 
          />
          <Route 
            path="/register" 
            element={isAuthenticated ? <Navigate to="/dashboard" /> : <Register />} 
          />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute isAuthenticated={isAuthenticated}>
                <Dashboard userRole={userRole} />
              </PrivateRoute>
            }
          />
          <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
