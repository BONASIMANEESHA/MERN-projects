import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Dashboard.css';
import './ResultsPage.css';

// Sample Book Covers (replace with real images)
import b11 from './assets/b11.jpg';
import b12 from './assets/b12.jpg';
import b13 from './assets/b13.jpg';
import b14 from './assets/b14.jpg';
import b15 from './assets/b15.jpg';
import b16 from './assets/b16.jpg';
import b17 from './assets/b17.jpg';
import b18 from './assets/b18.jpg';
import b19 from './assets/b19.jpg';
import b20 from './assets/b20.jpg';
import b22 from './assets/b22.jpg';
import b23 from './assets/b23.jpg';
import b24 from './assets/b24.jpg';
import b25 from './assets/b25.jpg';
import b26 from './assets/b26.jpg';
import b27 from './assets/b27.jpg';
import b28 from './assets/b28.jpg';
import b29 from './assets/b29.jpg';
import b30 from './assets/b30.jpg';
import b31 from './assets/b31.jpg';
import b32 from './assets/b32.jpg';
import b33 from './assets/b33.jpg';
import b34 from './assets/b34.jpg';
import b35 from './assets/b35.jpg';

const allBookDetails = {
  'HTML & CSS by Jon Duckett': {
    image: b11,
    link: 'https://wtf.tw/ref/duckett.pdf'
  },
  'JavaScript for Beginners': {
    image: b12,
    link: 'http://www.gurukultti.org/admin/notice/javascript.pdf'
  },
  'Eloquent JavaScript': {
    image: b13,
    link: 'https://eloquentjavascript.net/Eloquent_JavaScript_small.pdf'
  },
  'You Don’t Know JS': {
    image: b14,
    link: 'https://github.com/getify/You-Dont-Know-JS'
  },
  'Clean Code': {
    image: b15,
    link: 'https://www.oreilly.com/library/view/clean-code/9780136083238/'
  },
  'Design Patterns in JavaScript': {
    image: b16,
    link: 'https://pepa.holla.cz/wp-content/uploads/2016/08/Pro-JavaScript-Design-Patterns.pdf'
  },
  'AI Basics for Beginners': {
    image: b17,
    link: 'https://aim.gov.in/Lets_learn_AI_Base_Module.pdf'
  },
  'Python Crash Course': {
    image: b18,
    link: 'https://nostarch.com/pythoncrashcourse2e'
  },
  'Hands-On ML with Scikit-Learn': {
    image: b19,
    link: 'https://www.clc.hcmus.edu.vn/wp-content/uploads/2017/11/Hands_On_Machine_Learning_with_Scikit_Learn_and_TensorFlow.pdf'
  },
  'Python Machine Learning': {
    image: b20,
    link: 'http://radio.eng.niigata-u.ac.jp/wp/wp-content/uploads/2020/06/python-machine-learning-2nd.pdf'
  },
  'Deep Learning with Python': {
    image: b22,
    link: 'https://www.manning.com/books/deep-learning-with-python-second-edition'
  },
  'AI: A Modern Approach': {
    image: b23,
    link: 'https://aima.cs.berkeley.edu/'
  },
  'Data Science for Beginners': {
    image: b24,
    link: 'https://www.microsoft.com/en-us/learning/data-science-for-beginners.aspx'
  },
  'Python for Data Analysis': {
    image: b25,
    link: 'https://wesmckinney.com/book/'
  },
  'Data Science from Scratch': {
    image: b26,
    link: 'https://www.oreilly.com/library/view/data-science-from/9781492041122/'
  },
  'Practical Statistics for Data Scientists': {
    image: b27,
    link: 'https://www.oreilly.com/library/view/practical-statistics-for/9781492072935/'
  },
  'Designing Data-Intensive Applications': {
    image: b28,
    link: 'https://dataintensive.net/'
  },
  'Advanced Analytics with Python': {
    image: b29,
    link: 'https://www.packtpub.com/product/advanced-analytics-with-python/9781787125933'
  },
  'Head First Java': {
    image: b30,
    link: 'https://www.oreilly.com/library/view/head-first-java/0596009208/'
  },
  'Effective Java': {
    image: b31,
    link: 'https://www.oreilly.com/library/view/effective-java-3rd/9780134686097/'
  },
  'Python Programming': {
    image: b32,
    link: 'https://docs.python.org/3/tutorial/'
  },
  'Automate the Boring Stuff with Python': {
    image: b33,
    link: 'https://automatetheboringstuff.com/'
  },
  'Learning React': {
    image: b34,
    link: 'https://www.oreilly.com/library/view/learning-react-2nd/9781492051718/'
  },
  'Fullstack React': {
    image: b35,
    link: 'https://www.fullstackreact.com/'
  }
};

const suggestions = {
  'Web Development': {
    starting: ['HTML & CSS by Jon Duckett', 'JavaScript for Beginners'],
    medium: ['Eloquent JavaScript', 'You Don’t Know JS'],
    advanced: ['Clean Code', 'Design Patterns in JavaScript'],
    videos: {
      starting: ['https://www.youtube.com/live/d0GkjcBGVbc?si=Quroh3PMcAa3XWZi', 'https://youtu.be/nu_pCVPKzTk?si=zy7X1F8Jn3QCR3hE'],
      medium: ['https://youtu.be/ZxKM3DCV2kE?si=dLOGycTrwNYnurSU', 'https://youtu.be/G3e-cpL7ofc?si=KQ4TkOP9Tjs5QsEQ'],
      advanced: ['https://youtu.be/R11tvGM3nDY?si=z4jl2ecKb0UpiFpN', 'https://youtu.be/Kah88N8W5rs?si=EVOJ9ewbshfAXomU']
    }
  },
  'AI & ML': {
    starting: ['AI Basics for Beginners', 'Python Crash Course'],
    medium: ['Hands-On ML with Scikit-Learn', 'Python Machine Learning'],
    advanced: ['Deep Learning with Python', 'AI: A Modern Approach'],
    videos: {
      starting: ['https://youtu.be/JMUxmLyrhSk?si=FVOWKGYm7pejKelx', 'https://youtu.be/UehuI1w10lg?si=iZzROGouDA3sEMQQ'],
      medium: ['https://youtu.be/i_LwzRVP7bg?si=Iv3hYulgEDmtXyYH', 'https://youtu.be/z18nw4adsx4?si=r2xeFSvH_8DON-F9'],
      advanced: ['https://youtu.be/GwIo3gDZCVQ?si=L8CUogJfbpRSL6Iu', 'https://youtu.be/JxgmHe2NyeY?si=mHOAPWEdmpaM8bKN']
    }
  },
  'Data Science': {
    starting: ['Data Science for Beginners', 'Python for Data Analysis'],
    medium: ['Data Science from Scratch', 'Practical Statistics for Data Scientists'],
    advanced: ['Designing Data-Intensive Applications', 'Advanced Analytics with Python'],
    videos: {
      starting: ['https://youtu.be/X3paOmcrTjQ?si=r_xoBbFN1haRWaic', 'https://youtu.be/KxryzSO1Fjs?si=LjGxKdqJcfl36gsV'],
      medium: ['https://youtu.be/ua-CiDNNj30?si=DimsCyeH5zizEGVa', 'https://youtu.be/LZzq1zSL1bs?si=AnWeqGqOJ935cXl6'],
      advanced: ['https://youtu.be/gDZ6czwuQ18?si=T5Dd_a6TLEvRVjoC', 'https://youtu.be/RBSUwFGa6Fk?si=-L21fNzc5RAKYqXo']
    }
  },
  'Java': {
    starting: ['Head First Java'],
    medium: ['Effective Java'],
    advanced: ['Effective Java'],
    videos: {
      starting: ['https://youtu.be/drQK8ciCAjY?si=H9RR8XZCRkhM6Tzg', 'https://youtu.be/kJ0PKUMWnQI?si=U8iwQfwf6RxVFhut'],
      medium: ['https://youtu.be/7-lK9EpBS_Y?si=MXfLG8E_l-xm6upo', 'https://youtu.be/UmnCZ7-9yDY?si=UDFXxyu-g5epjRu0'],
      advanced: ['https://www.youtube.com/live/CFD9EFcNZTQ?si=7DREhUNikjAuwvr2', 'https://youtu.be/A0pu92-pYhE?si=O4Q6z9HbqZphh0P4']
    }
  },
  'Python': {
    starting: ['Python Programming', 'Automate the Boring Stuff with Python'],
    medium: ['Python Machine Learning'],
    advanced: ['Deep Learning with Python'],
    videos: {
      starting: ['https://youtu.be/kqtD5dpn9C8?si=4_qAUDO5THekbGKb', 'https://youtu.be/WHY3bz5_QdI?si=RHH-AstSRM9qXlhm'],
      medium: ['https://youtu.be/VchuKL44s6E?si=q0UcmIOAaEe8besH', 'https://youtu.be/N4mEzFDjqtA?si=KeJ_o8ouJgwuC9kO'],
      advanced: ['https://youtu.be/L5sZ6WgOnj0?si=6hNg1xen0uLjOY_X', 'https://youtu.be/WGJJIrtnfpk?si=mVI5WxWUOFqdITFK']
    }
  },
  'React': {
    starting: ['Learning React'],
    medium: ['Fullstack React'],
    advanced: ['Fullstack React'],
    videos: {
      starting: ['https://youtu.be/SqcY0GlETPk?si=jTayaizR-bMcijEA', 'https://youtu.be/Y2hgEGPzTZY?si=kHHPmj352GRqloQA'],
      medium: ['https://youtu.be/Znqv84xi8Vs?si=9ZH722MS8cT9ruKa', 'https://youtu.be/7Vo_VCcWupQ?si=xPzyUI9ad0PT7vf-'],
      advanced: ['https://youtu.be/VUN8crQ8U6g?si=FvZNm3Y5g-zBcajX', 'https://youtu.be/YP2f-ErXG_M?si=b0E6Kb51cFM1ACJ7']
    }
  }
};

const ResultsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { domain, progress, studentName } = location.state || {};

  if (!domain || !progress) {
    return (
      <div className="dashboard-card">
        <p>Missing input data. Please <button onClick={() => navigate('/')}>go back</button> and enter details.</p>
      </div>
    );
  }

  let progressLevel = '';
  const input = progress.toLowerCase();
  if (input.includes('starting') || input.includes('beginner')) progressLevel = 'starting';
  else if (input.includes('medium') || input.includes('intermediate')) progressLevel = 'medium';
  else if (input.includes('advanced') || input.includes('expert')) progressLevel = 'advanced';

  const bookTitles = suggestions[domain]?.[progressLevel] || [];
  const videoLinks = suggestions[domain]?.videos[progressLevel] || [];

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-card">
        <h2>Welcome, {studentName}!</h2>
        <p>📚 Domain: {domain}</p>
        <p>🧠 Your Progress: {progress}</p>
        <p>📈 Level Detected: {progressLevel || 'Unknown (Please include level in input)'}</p>

        <div className="plan-section">
          <p className="section-title">📝 Today’s Plan</p>
          <ul>
            <li>Review: {progress}</li>
            <li>Watch 1 suggested video</li>
            <li>Read 1 chapter from suggested book</li>
            <button onClick={() => navigate('/tips')} className="take-test-btn">
              Tips To Study
          </button>
          </ul>
        </div>

        <div className="resources-section">
          <p className="section-title">📘 Suggested Books</p>
          {bookTitles.length > 0 ? (
            <div className="book-card-container">
              {bookTitles.map((title, i) => {
                const book = allBookDetails[title];
                return (
                  <div className="book-card" key={i}>
                    <img src={book?.image} alt={title} />
                    <h4>{title}</h4>
                    <a href={book?.link} target="_blank" rel="noopener noreferrer">
                      <button className="read-more-btn">Read More</button>
                    </a>
                  </div>
                );
              })}
            </div>
          ) : (
            <p>No books found for this level.</p>
          )}

          <p className="section-title">🎥 Suggested Videos</p>
          {videoLinks.length > 0 ? (
            <div className="video-links-container">
              {videoLinks.map((link, i) => (
                <a href={link} target="_blank" rel="noopener noreferrer" key={i}>
                  <button className="video-btn">Watch Video {i + 1}</button>
                </a>
              ))}
            </div>
          ) : (
            <p>No videos found for this level.</p>
          )}

          <div className="take-test-container">
          <button 
          onClick={() => {
            if (domain && progress) {
              navigate('/test-instructions', { state: { domain, progress } });
            } else {
              alert("Missing test data. Please go back and select domain/progress.");
            }
          }} 
          className="take-test-btn"
        >
              Take Test
            </button>
            <button 
    onClick={() => navigate('/quiz')} 
    style={{ backgroundColor: 'green', color: 'white', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', border: 'none' }}
  >
    Take Quiz
  </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;