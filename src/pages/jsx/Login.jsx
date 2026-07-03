import React, { useState } from 'react';
import '../css/login.css';

function Login({ onLoginSuccess, onNavigateToRegister }) {
  // Use useState with email and password state setters as requested
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();

    // Check credentials as specified by user
    if (email === 'n4zr@example.com' && password === '1234') {
      alert('Login Successful! Redirecting to Home page.');
      onLoginSuccess(); // Navigates to Home
    } else {
      setErrorMessage('Invalid Email or Password! Try n4zr@example.com and 1234.');
    }
  };

  return (
    <div className="form-container">
      <h2>Student Login</h2>
      <p className="subtitle">Enter your credentials to access the Home page.</p>

      {errorMessage && <div className="error-box">{errorMessage}</div>}

      <form onSubmit={handleLoginSubmit} className="student-form">
        {/* Email Field with setEmail */}
        <div className="form-group">
          <label htmlFor="login-email">Email:</label>
          <input
            type="email"
            id="login-email"
            placeholder="n4zr@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password Field with setPassword */}
        <div className="form-group">
          <label htmlFor="login-password">Password:</label>
          <input
            type="password"
            id="login-password"
            placeholder="1234"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="submit-btn">Login</button>
      </form>

      {/* Show Demo Credentials Helper for User */}
      <div className="demo-credentials">
        <p><strong>Demo Credentials:</strong></p>
        <p>Email: <code>n4zr@example.com</code></p>
        <p>Password: <code>1234</code></p>
      </div>


      );
}

      export default Login;
