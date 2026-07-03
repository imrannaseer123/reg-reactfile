import React, { useState } from 'react';
import Register from './pages/jsx/Register';
import Login from './pages/jsx/Login';
import Home from './pages/jsx/Home';

function App() {
  // Application-level page state: 'register' | 'login' | 'home'
  const [currentPage, setCurrentPage] = useState('register');

  // Callback to navigate after successful registration
  const handleRegisterSuccess = () => {
    setCurrentPage('login');
  };

  // Callback to navigate after successful login
  const handleLoginSuccess = () => {
    setCurrentPage('home');
  };

  // Callback to handle logout
  const handleLogout = () => {
    setCurrentPage('login');
  };

  return (
    <div className="App">
      {currentPage === 'register' && (
        <Register onNavigateToLogin={handleRegisterSuccess} />
      )}
      
      {currentPage === 'login' && (
        <Login 
          onLoginSuccess={handleLoginSuccess} 
          onNavigateToRegister={() => setCurrentPage('register')} 
        />
      )}
      
      {currentPage === 'home' && (
        <Home onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
