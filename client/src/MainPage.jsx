import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './MainPage.css';
import studentImage from './assets/student.jpg';

const MainPage = () => {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState('');
  const [showProfileOptions, setShowProfileOptions] = useState(false);

  useEffect(() => {
    const email = localStorage.getItem('userEmail');
    if (email) {
      setUserEmail(email);
    }
  }, []);

  const handleLoginClick = () => {
    navigate('/login'); // ✅ navigate to LoginPage.jsx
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
    localStorage.removeItem('role');
    setUserEmail('');
    setShowProfileOptions(false);
    navigate('/'); // optional: back to main page
  };

  return (
    <div className="main-container">
      <header className="navbar">
        <div className="logo">Personalized Learning Assistant</div>

        <nav className="nav-links">
          <button onClick={() => document.getElementById('home').scrollIntoView({ behavior: 'smooth' })}>
            Home
          </button>
          <button onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>
            About
          </button>
          <button onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
            Contact
          </button>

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
            <button onClick={handleLoginClick} className="login-button">
              Login
            </button>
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
