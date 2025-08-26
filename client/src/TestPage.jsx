


import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getQuestionsByDomainAndProgress } from './questions';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import signatureImg from './assets/signature.jpeg';

const TestPage = () => {
  const location = useLocation();
  const { domain, progress } = location.state || {};

  const [selectedOption, setSelectedOption] = useState([]);
  const [performance, setPerformance] = useState(null);
  const [keepLearning, setKeepLearning] = useState(false);
  const [feedback, setFeedback] = useState([]);
  const [timeLeft, setTimeLeft] = useState(600);

  const questions = getQuestionsByDomainAndProgress(domain, progress);

  useEffect(() => {
    if (performance !== null) return;
    if (timeLeft === 0) {
      calculatePerformance();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, performance]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleOptionChange = (e, questionIndex) => {
    const updatedSelectedOptions = [...selectedOption];
    updatedSelectedOptions[questionIndex] = e.target.value;
    setSelectedOption(updatedSelectedOptions);
  };

  const calculatePerformance = () => {
    let score = 0;
    const result = questions.map((q, index) => {
      const isCorrect = selectedOption[index] === q.answer;
      if (isCorrect) score++;
      return {
        ...q,
        isCorrect,
        selectedOption: selectedOption[index],
      };
    });

    setPerformance(score);
    setKeepLearning(score < 8);
    setFeedback(result);
  };

  // const generateCertificate = () => {
  //   const userData = JSON.parse(localStorage.getItem('user'));
  //   const userName = userData?.name || 'Student';
  //   console.log("User Data from localStorage:", userData);
  //   const currentDate = new Date().toLocaleDateString();

  //   const doc = new jsPDF();

  //   doc.setFontSize(24);
  //   doc.setTextColor(40, 40, 40);
  //   doc.text('Certificate of Achievement', 105, 40, null, null, 'center');

  //   doc.setFontSize(18);
  //   doc.text(`This certifies that`, 105, 60, null, null, 'center');

  //   doc.setFontSize(22);
  //   doc.setTextColor(0, 102, 204);
  //   doc.text(userName, 105, 75, null, null, 'center');

  //   doc.setFontSize(18);
  //   doc.setTextColor(40, 40, 40);
  //   doc.text(`has successfully completed the test`, 105, 90, null, null, 'center');
  //   doc.text(`in the domain of ${domain}`, 105, 105, null, null, 'center');
  //   doc.text(`with a score of ${performance}/10`, 105, 120, null, null, 'center');

  //   doc.setFontSize(14);
  //   doc.text(`Date: ${currentDate}`, 20, 140);

  //   doc.text('Signature', 160, 140);
  //   doc.line(150, 142, 200, 142);

  //   doc.save(`${userName}_certificate.pdf`);
  // };

  const generateCertificate = () => {
    const userData = JSON.parse(localStorage.getItem('user'));
    const userName = userData?.name || 'Student';
    console.log("User Data from localStorage:", userData);
  
    const currentDate = new Date().toLocaleDateString();
    const doc = new jsPDF();
  
    doc.setFontSize(24);
    doc.setTextColor(40, 40, 40);
    doc.text('Certificate of Achievement', 105, 40, null, null, 'center');
  
    doc.setFontSize(18);
    doc.text(`This certifies that`, 105, 60, null, null, 'center');
  
    doc.setFontSize(22);
    doc.setTextColor(0, 102, 204);
    doc.text(userName, 105, 75, null, null, 'center');
  
    doc.setFontSize(18);
    doc.setTextColor(40, 40, 40);
    doc.text(`has successfully completed the test`, 105, 90, null, null, 'center');
    doc.text(`in the domain of ${domain}`, 105, 105, null, null, 'center');
    doc.text(`with a score of ${performance}/10`, 105, 120, null, null, 'center');
  
    doc.setFontSize(14);
    doc.text(`Date: ${currentDate}`, 20, 140);
  
    // Add signature image
    doc.addImage(signatureImg, 'PNG', 150, 130, 40, 20); // X, Y, width, height
  
    doc.setFontSize(12);
    doc.text('Director of Learning', 160, 155, null, null, 'center');
  
    doc.save(`${userName}_certificate.pdf`);
  };
  return (
    <div
      className="test-page-container"
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        minHeight: '100vh',
      }}
    >
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>🎯 All the best!</h2>
      <div
        className="test-box"
        style={{
          border: '2px solid green',
          padding: '20px',
          borderRadius: '10px',
          maxWidth: '800px',
          width: '100%',
        }}
      >
        <h2 style={{ textAlign: 'center' }}>Test Questions</h2>
        <h3 style={{ textAlign: 'center', color: 'red' }}>
          ⏰ Time Left: {formatTime(timeLeft)}
        </h3>

        {questions.map((q, index) => (
          <div className="question" key={index} style={{ marginBottom: '20px' }}>
            <h3>{index + 1}. {q.question}</h3>
            <div className="options">
              {q.options.map((option, optionIndex) => (
                <label key={optionIndex} style={{ display: 'block', margin: '4px 0' }}>
                  <input
                    type="radio"
                    name={`question-${index}`}
                    value={option}
                    onChange={(e) => handleOptionChange(e, index)}
                    checked={selectedOption[index] === option}
                    style={{ marginRight: '8px' }}
                    disabled={performance !== null}
                  />
                  {option}
                </label>
              ))}
            </div>
          </div>
        ))}

        <div className="submit-btn-container" style={{ textAlign: 'center' }}>
          <button
            onClick={calculatePerformance}
            className="submit-btn"
            disabled={performance !== null}
            style={{
              backgroundColor: 'green',
              color: 'white',
              padding: '10px 20px',
              fontSize: '16px',
              borderRadius: '5px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Submit
          </button>
        </div>

        {performance !== null && (
          <div className="performance-feedback" style={{ marginTop: '30px', textAlign: 'center' }}>
            <h3>Your Performance: {performance}/10</h3>
            <p>
              {performance >= 8
                ? '🌟 Excellent!'
                : performance >= 5
                ? '👍 Average'
                : '📘 Keep Practicing'}
            </p>
            {keepLearning && <p>Keep learning! You're doing great!</p>}
          </div>
        )}

        {performance !== null && (
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <button
              onClick={generateCertificate}
              style={{
                backgroundColor: '#007bff',
                color: 'white',
                padding: '10px 20px',
                fontSize: '16px',
                borderRadius: '5px',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Download Certificate
            </button>
          </div>
        )}

        {performance !== null && (
          <div className="answer-feedback" style={{ marginTop: '30px' }}>
            <h3>Answer Feedback:</h3>
            {feedback.map((q, index) => (
              <div className="feedback" key={index} style={{ marginBottom: '20px' }}>
                <h4>{q.question}</h4>
                <div className="answer-options">
                  {q.options.map((option, optionIndex) => {
                    const isSelected = q.selectedOption === option;
                    const isCorrect = option === q.answer;
                    const wasCorrectlySelected = isSelected && isCorrect;
                    const wasIncorrectlySelected = isSelected && !isCorrect;
                    const shouldShowCorrect = !isSelected && isCorrect;

                    return (
                      <div
                        key={optionIndex}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          backgroundColor: wasCorrectlySelected
                            ? '#d4edda'
                            : wasIncorrectlySelected
                            ? '#f8d7da'
                            : shouldShowCorrect
                            ? '#d4edda'
                            : 'transparent',
                          padding: '5px 10px',
                          borderRadius: '5px',
                          marginBottom: '5px',
                        }}
                      >
                        <span style={{ flexGrow: 1 }}>{option}</span>
                        {wasCorrectlySelected && <span style={{ color: 'green' }}>✔</span>}
                        {wasIncorrectlySelected && <span style={{ color: 'red' }}>✖</span>}
                        {shouldShowCorrect && <span style={{ color: 'green' }}>✔</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TestPage;

