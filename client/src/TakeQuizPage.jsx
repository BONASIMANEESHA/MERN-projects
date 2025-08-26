import React, { useEffect, useState } from "react";
import quizData from "./quizQuestions";
import "./TakeQuizPage.css"; // Import the CSS styles

const TakeQuizPage = ({ domain = "Web Development", progress = "Beginning" }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10);

  const questions = quizData[domain][progress];

  useEffect(() => {
    if (timeLeft === 0) {
      handleNext();
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleOptionClick = (option) => {
    setSelectedOption(option);
  };

  const handleNext = () => {
    if (selectedOption === questions[currentQuestion].answer) {
      setScore(prev => prev + 1);
    }
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedOption(null);
      setTimeLeft(10);
    } else {
      setShowResult(true);
    }
  };

  const getPerformance = () => {
    if (score === 5) return "Excellent";
    if (score >= 3) return "Good";
    if (score >= 1) return "Needs Improvement";
    return "Poor";
  };

  if (showResult) {
    return (
      <div className="quiz-result">
        <h2>Quiz Completed!</h2>
        <p>Your Score: {score} / 5</p>
        <p>Performance: {getPerformance()}</p>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <h2 className="question-number">Question {currentQuestion + 1}</h2>
      <p className="question-text">{questions[currentQuestion].question}</p>
      <div className="options">
        {questions[currentQuestion].options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => handleOptionClick(option)}
            className={`option-button ${selectedOption === option ? "selected" : ""}`}
          >
            {option}
          </button>
        ))}
      </div>
      <p className="timer">Time left: {timeLeft}s</p>
      <button onClick={handleNext} disabled={!selectedOption} className="submit-button">
        Submit
      </button>
    </div>
  );
};

export default TakeQuizPage;
