import React from 'react';
import { useNavigate } from 'react-router-dom';
import './TestInstructionsPage.css';

const TestInstructionsPage = () => {
  const navigate = useNavigate();
 // const location = useLocation();
  //const { domain, progress } = location.state || {};

  return (
    <div className="instructions-container">
      <h2>Test Guidelines</h2>
      <div className="guidelines">
        <ul>
          <li>This test consists of 10 multiple-choice questions.</li>
          <li>Each correct answer will add 1 mark to your score.</li>
          <li>For each wrong answer, 1 mark will be deducted.</li>
          <li>Make sure to answer all questions before submitting the test.</li>
        </ul>
      </div>

      <div className="start-test-btn-container">
        <button
  onClick={() => navigate("/test")}
  className="start-test-btn"
  style={{
    padding: "12px 25px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    transition: "0.2s",
  }}
  onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#1d4ed8")}
  onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#2563eb")}
>
  Start Test
</button>

      </div>
    </div>
  );
};

export default TestInstructionsPage;
