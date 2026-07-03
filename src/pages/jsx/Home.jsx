import React, { useState } from 'react';
import NavigationBar from '../../Components/NavigationBar';
import { studentsList } from '../../data/studentdata';
import '../css/home.css';

function Home({ onLogout }) {
  // Navigation tab state: 'dashboard' | 'students' | 'about'
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="tab-content">
            <h3>Dashboard Overview</h3>
            <p>Welcome back! You have successfully logged into the system.</p>
            <div className="stats-card">
              <h4>Total Registrations</h4>
              <p className="stats-number">{studentsList.length}</p>
              <p>students currently in database</p>
            </div>
          </div>
        );
      case 'students':
        return (
          <div className="tab-content">
            <h3>Registered Students</h3>
            {studentsList.length === 0 ? (
              <p className="no-data">No students registered yet. Go back to registration and sign up a student!</p>
            ) : (
              <div className="table-wrapper">
                <table className="students-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Age</th>
                      <th>Date of Birth</th>
                      <th>Phone</th>
                      <th>Course</th>
                      <th>Gender</th>
                      <th>Hobbies</th>
                    </tr>
                  </thead>
                  <tbody>
                    {studentsList.map((student, index) => (
                      <tr key={index}>
                        <td>{student.fullName}</td>
                        <td>{student.email}</td>
                        <td>{student.age}</td>
                        <td>{student.dob}</td>
                        <td>{student.phone}</td>
                        <td>{student.course}</td>
                        <td>{student.gender}</td>
                        <td>{student.hobbies}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      case 'about':
        return (
          <div className="tab-content">
            <h3>About This Application</h3>
            <p>This is a beginner-level react application designed to demonstrate:</p>
            <ul className="about-list">
              <li>1. Multi-input student registration using the <strong>FormData</strong> object.</li>
              <li>2. Controlled login forms with <strong>useState</strong> hooks.</li>
              <li>3. Conditional page routing via React state.</li>
              <li>4. Navigation bar menu switching.</li>
            </ul>
          </div>
        );
      default:
        return <div>Tab not found</div>;
    }
  };

  return (
    <div className="home-container">
      <NavigationBar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={onLogout} />
      <main className="home-content">
        {renderContent()}
      </main>
    </div>
  );
}

export default Home;
