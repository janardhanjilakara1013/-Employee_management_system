import { useState, useEffect } from 'react';
import './App.css';
import Login from './pages/Login';
import EmployeeDashboard from './pages/EmployeeDashboard';
import AddEmployee from './pages/AddEmployee';
import MockAPI from './pages/MockAPI';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setCurrentPage('dashboard');
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const refreshEmployees = () => {
    // Trigger re-fetch in dashboard
    setCurrentPage('dashboard');
  };

  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div>
      {currentPage === 'dashboard' && (
        <EmployeeDashboard onLogout={handleLogout} onNavigate={handleNavigate} />
      )}
      {currentPage === 'add' && (
        <AddEmployee onLogout={handleLogout} onNavigate={handleNavigate} onSuccess={refreshEmployees} />
      )}
      {currentPage === 'mock' && (
        <MockAPI onLogout={handleLogout} onNavigate={handleNavigate} />
      )}
    </div>
  );
}

export default App;
