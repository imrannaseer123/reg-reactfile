import React from 'react';
import { addStudent } from '../../data/studentdata';
import '../css/register.css';

function Register({ onNavigateToLogin }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    // Create FormData object from the form
    const formData = new FormData(e.currentTarget);

    // Process form values using the FormData methods
    const fullName = formData.get('fullName');
    const email = formData.get('email');
    const password = formData.get('password');
    const age = formData.get('age');
    const dob = formData.get('dob');
    const phone = formData.get('phone');
    const gender = formData.get('gender');
    const course = formData.get('course');
    const studyTime = formData.get('studyTime');
    const themeColor = formData.get('themeColor');
    const skillLevel = formData.get('skillLevel');
    const bio = formData.get('bio');

    // Get all checked hobbies as an array
    const hobbies = formData.getAll('hobbies');

    // Create the student data object
    const studentData = {
      fullName,
      email,
      password,
      age,
      dob,
      phone,
      gender,
      course,
      studyTime,
      skillLevel,
      bio,
      hobbies: hobbies.join(', ') || 'None'
    };

    // Basic validation check
    if (!fullName || !email || !password) {
      alert('Please enter Name, Email, and Password!');
      return;
    }

    // Save to our in-memory list
    addStudent(studentData);

    alert('Student Registered Successfully! Now redirecting to Login.');

    // Navigate to Login
    onNavigateToLogin();
  };

  return (
    <div className="form-container">
      <h2>Student Registration</h2>
      <p className="subtitle">Fill out the fields to register. Uses FormData method.</p>

      <form onSubmit={handleSubmit} className="student-form">
        {/* 1. Text Input */}
        <div className="form-group">
          <label htmlFor="fullName">Full Name:</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            placeholder="Enter full name"
            required
          />
        </div>

        {/* 2. Email Input */}
        <div className="form-group">
          <label htmlFor="email">Email Address:</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="student@example.com"
            required
          />
        </div>

        {/* 3. Password Input */}
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter password"
            required
          />
        </div>

        {/* 4. Number Input */}
        <div className="form-group">
          <label htmlFor="age">Age:</label>
          <input
            type="number"
            id="age"
            name="age"
            min="15"
            max="100"
            placeholder="18"
            required
          />
        </div>

        {/* 5. Date Input */}
        <div className="form-group">
          <label htmlFor="dob">Date of Birth:</label>
          <input
            type="date"
            id="dob"
            name="dob"
            required
          />
        </div>

        {/* 6. Tel Input */}
        <div className="form-group">
          <label htmlFor="phone">Phone Number:</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="123-456-7890"
            required
          />
        </div>

        {/* 7. Select Dropdown */}
        <div className="form-group">
          <label htmlFor="course">Course / Department:</label>
          <select id="course" name="course" required>
            <option value="">Select a course</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Electrical Engineering">Electrical Engineering</option>
            <option value="Mechanical Engineering">Mechanical Engineering</option>
          </select>
        </div>

        {/* 8. Radio Buttons (Male / Female / Other) */}
        <div className="form-group">
          <label>Gender:</label>
          <div className="radio-group">
            <label className="radio-label">
              <input type="radio" name="gender" value="Male" defaultChecked /> Male
            </label>
            <label className="radio-label">
              <input type="radio" name="gender" value="Female" /> Female
            </label>
            <label className="radio-label">
              <input type="radio" name="gender" value="Other" /> Other
            </label>
          </div>
        </div>

        {/* 9. Checkbox Group */}
        <div className="form-group">
          <label>Hobbies / Interests:</label>
          <div className="checkbox-group">
            <label className="checkbox-label">
              <input type="checkbox" name="hobbies" value="Coding" /> Coding
            </label>
            <label className="checkbox-label">
              <input type="checkbox" name="hobbies" value="Gaming" /> Gaming
            </label>
            <label className="checkbox-label">
              <input type="checkbox" name="hobbies" value="Sports" /> Sports
            </label>
          </div>
        </div>

        {/* 10. Time Input */}
        <div className="form-group">
          <label htmlFor="studyTime">Preferred Study Time:</label>
          <input
            type="time"
            id="studyTime"
            name="studyTime"
          />
        </div>

        {/* 12. Range Input */}
        <div className="form-group">
          <label htmlFor="skillLevel">Skill Level (0-10):</label>
          <input
            type="range"
            id="skillLevel"
            name="skillLevel"
            min="0"
            max="10"
            defaultValue="5"
          />
        </div>

        {/* 13. Textarea Input */}
        <div className="form-group">
          <label htmlFor="bio">About Yourself (Bio):</label>
          <textarea
            id="bio"
            name="bio"
            rows="3"
            placeholder="Tell us about your interests and studies..."
          ></textarea>
        </div>

        <button type="submit" className="submit-btn">Register Student</button>
      </form>

      <div className="footer-link">
        Already registered? <span className="link-text" onClick={onNavigateToLogin}>Login here</span>
      </div>
    </div>
  );
}

export default Register;
