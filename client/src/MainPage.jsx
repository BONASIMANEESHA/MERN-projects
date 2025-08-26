
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './MainPage.css';
import studentImage from './assets/student.jpg';

const MainPage = () => {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showProfileOptions, setShowProfileOptions] = useState(false);

  useEffect(() => {
    const email = localStorage.getItem('userEmail');
    if (email) {
      setUserEmail(email);
    }
  }, []);

  const handleLoginClick = () => {
    setShowLoginModal(true);
  };

  const handleLoginSubmit = async () => {
    const response = await fetch(`http://localhost:5000/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: emailInput, password: passwordInput }),
    });

    const data = await response.json();

    if (data.status === 'ok') {
      localStorage.setItem('userEmail', emailInput);
      localStorage.setItem('token', data.token);
      setUserEmail(emailInput);
      setShowLoginModal(false);
      navigate('/dashboard');
    } else {
      alert(data.error || 'Login failed');
    }
  };

  const handleProfileClick = () => {
    setShowProfileOptions(!showProfileOptions);
  };

  const handleUpdateDetails = () => {
    navigate('/update-profile');
  };

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    localStorage.removeItem('token');
    setUserEmail('');
    setShowProfileOptions(false);
  };

  return (
    <div className="main-container">
      {/* Login Modal */}
      {showLoginModal && (
        <div className="login-modal">
          <div className="login-form">
            <h2>User Login</h2>
            <input
              type="email"
              placeholder="Email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
            />
            <button onClick={handleLoginSubmit}>Login</button>
            <button onClick={() => setShowLoginModal(false)} className="cancel-btn">Cancel</button>
            <p className="register-link">
              Don't have an account? <a href="/register">Register</a>
            </p>
          </div>
        </div>
      )}

      <header className="navbar">
        <div className="logo">Personalized Learning Assistant</div>
        <nav className="nav-links">
          <button onClick={() => document.getElementById('home').scrollIntoView({ behavior: 'smooth' })}>Home</button>
          <button onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>About</button>
          <button onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>Contact</button>
          {userEmail ? (
            <div className="profile-container">
              <div className="profile-icon" onClick={handleProfileClick}>
                {userEmail.charAt(0).toUpperCase()}
              </div>
              {showProfileOptions && (
                <div className="profile-dropdown">
                  <p>{userEmail}</p>
                  <button onClick={handleUpdateDetails}>Update Profile</button>
                  <button onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <button onClick={handleLoginClick} className="login-button">Login</button>
          )}
        </nav>
      </header>

      <main id="home" className="main-content">
        <h1>Welcome to Personalized Learning Assistant</h1>
        <p>Enhance your learning experience with AI-driven personalized content.</p>
        <img src={studentImage} alt="Student learning" className="main-image" />
      </main>

      <section id="about" className="about-section">
        <h2>About Personalized Learning Assistant</h2>
        <p>
          The Personalized Learning Assistant is an AI-powered tool designed to help students learn more effectively and efficiently...
        </p>
      </section>

      <section id="contact" className="contact-section">
        <h2>Contact Us</h2>
        <div className="contact-info">
          <div className="contact-item">
            <i className="fas fa-phone-alt"></i>
            <p>9989516837</p>
          </div>
          <div className="contact-item">
            <i className="fas fa-envelope"></i>
            <p>bonasimaneesha@gmail.com</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MainPage;
