import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

// Importing images from assets folder
import book1 from './assets/book1.jpg';
import book2 from './assets/book2.jpg';
import book3 from './assets/book3.jpg';
import book4 from './assets/book4.jpg';
import book5 from './assets/book5.jpg';
import book6 from './assets/book6.jpg';
import book7 from './assets/book7.jpg';
import book8 from './assets/book8.jpeg';
import book9 from './assets/book9.jpg';

const allBooks = [
  {
    title: "Learning React",
    image: book1,
    link: "https://archive.org/download/OceanofPDF.comTheAlchemist/_OceanofPDF.com_The_Alchemist.pdf"
  },
  {
    title: "The Alchemist",
    image: book2,
    link: "https://ia801006.us.archive.org/13/items/OceanofPDF.comTheAlchemist/_OceanofPDF.com_The_Alchemist.pdf"
  },
  {
    title: "JavaScript: The Good Parts",
    image: book3,
    link: "https://andersonguelphjs.github.io/OReilly_JavaScript_The_Good_Parts_May_2008.pdf"
  },
  {
    title: "The Alchemist (Story)",
    image: book4,
    link: "https://example.com/the-alchemist"
  },
  {
    title: "Harry Potter and the Sorcerer's Stone",
    image: book5,
    link: "https://hazidesaratcollege.ac.in/library/uploads/85jkr_harrypotter_1.pdf"
  },
  {
    title: "The Great Gatsby",
    image: book6,
    link: "https://www.planetebook.com/free-ebooks/the-great-gatsby.pdf"
  },
  {
    title: "Core JAVA",
    image: book7,
    link: "/https://www.iitk.ac.in/esc101/share/downloads/javanotes5.pdf"
  },
  {
    title: "Python",
    image: book8,
    link: "https://assets.openstax.org/oscms-prodcms/media/documents/Introduction_to_Python_Programming_-_WEB.pdf"
  },
  {
    title: "Jungle Book",
    image: book9,
    link: "https://www.gutenberg.org/files/236/236-h/236-h.htm"
  }
];

const Dashboard = () => {
  const [domain, setDomain] = useState('');
  const [progress, setProgress] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validation to ensure both domain and progress are filled
    if (!domain || !progress.trim()) {
      alert('Please select a domain and provide your progress.');
      return;
    }
    navigate('/results', {
      state: { domain, progress, studentName: 'Student' }
    });
    
  
  };

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-card">
        <h2>Hello, Student!</h2>
        <p>Here’s your learning summary 👇</p>

        <form onSubmit={handleSubmit} className="form-section">
          <label>Select Domain:</label>
          <select value={domain} onChange={(e) => setDomain(e.target.value)} required>
            <option value="">--Choose Domain--</option>
            <option value="Web Development">Web Development</option>
            <option value="AI & ML">AI & ML</option>
            <option value="Data Science">Data Science</option>
            <option value="React JS">React JS</option>
            <option value="Java">Java</option>
            <option value="Python">Python</option>
          </select>

          <label>Enter your progress:</label>
          <select value={progress} onChange={(e) => setProgress(e.target.value)} required>
            <option value="">--Choose level--</option>
            <option value="starting">Easy</option>
            <option value=" medium">Medium</option>
            <option value="advanced">Advanced</option>
          </select>

          <button type="submit" className="action-btn">Save Progress</button>
        </form>
      </div>

      {/* Book Suggestions BELOW the form */}
      <div className="book-suggestion-section">
        <h3>📚 Suggested for you</h3>
        <div className="book-cards-container">
          {allBooks.map((book, index) => (
            <div className="book-card" key={index}>
              <img src={book.image} alt={book.title} className="book-image" />
              <h4>{book.title}</h4>
              <a href={book.link} target="_blank" rel="noopener noreferrer">
                <button className="read-more-btn">Read Now</button>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
