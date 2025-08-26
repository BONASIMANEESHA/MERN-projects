import React, { useState, useEffect } from 'react';
import './UpdateProfilePage.css';


const UpdateProfilePage = () => {
  const [userDetails, setUserDetails] = useState({
    name: '',
    email: '',
  });

  useEffect(() => {
    const userEmail = localStorage.getItem('userEmail');
    if (userEmail) {
      setUserDetails(prevState => ({
        ...prevState,
        email: userEmail,
      }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserDetails((prevDetails) => ({
      ...prevDetails,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('userEmail', userDetails.email);
    alert('Profile updated successfully!');
  };

  return (
    <div className="update-profile" style={{ padding: '2rem' }}>
      <h2>Update Your Profile</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={userDetails.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={userDetails.email}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default UpdateProfilePage;
