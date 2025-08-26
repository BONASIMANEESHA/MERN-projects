
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './RegisterPage.css';
import { FaEnvelope, FaPhone, FaLock } from 'react-icons/fa'; // Import icons

const RegisterPage = () => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
  
    const response = await fetch('http://localhost:5000/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, phone, password }),
    });
  
    const data = await response.json();
    if (data.status === 'ok') {
      alert('Registered successfully!');
      window.location.href = '/login';
    } else {
      alert(data.error || 'Registration failed');
    }
  };
  

  return (
    <div className="register-container2">
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <div className="input-group2">
          <label>Email</label>
          <div className="input-icon2">
            <FaEnvelope />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>
        <div className="input-group2">
          <label>Phone</label>
          <div className="input-icon2">
            <FaPhone />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
        </div>
        <div className="input-group2">
          <label>Password</label>
          <div className="input-icon2">
            <FaLock />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>
        <div className="input-group2">
          <label>Confirm Password</label>
          <div className="input-icon2">
            <FaLock />
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
        </div>
        <button type="submit" className="register-btn2">Register</button>
      </form>
      <p>Already have an account? <Link to="/">Login</Link></p>
    </div>
  );
};

export default RegisterPage;
