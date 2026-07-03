import React from 'react';
import '../pages/css/navigationbar.css';

function NavigationBar({ activeTab, setActiveTab, onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Student Portal</div>
      <ul className="navbar-menu">
        <li 
          className={activeTab === 'dashboard' ? 'active' : ''} 
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </li>
        <li 
          className={activeTab === 'students' ? 'active' : ''} 
          onClick={() => setActiveTab('students')}
        >
          Students List
        </li>
        <li 
          className={activeTab === 'about' ? 'active' : ''} 
          onClick={() => setActiveTab('about')}
        >
          About Us
        </li>
      </ul>
      <button className="logout-btn" onClick={onLogout}>Logout</button>
    </nav>
  );
}

export default NavigationBar;
