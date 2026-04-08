import React, { useState, useEffect } from "react";
import "./TestPage.css";

const dummyQuestions = [
  {
    question: "What is the capital of France?",
    options: ["Paris", "Berlin", "Madrid", "London"],
    answer: "Paris",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Mars", "Earth", "Jupiter", "Venus"],
    answer: "Mars",
  },
  {
    question: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "Home Tool Markup Language",
      "Hyperlink Text Mark Language",
      "HighText Machine Language",
    ],
    answer: "HyperText Markup Language",
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["CSS", "HTML", "Python", "Java"],
    answer: "CSS",
  },
  {
    question: "What does JS stand for?",
    options: ["JavaScript", "JavaStyle", "JustScript", "JoinScript"],
    answer: "JavaScript",
  },
  {
    question: "Which company developed React?",
    options: ["Facebook", "Google", "Microsoft", "Twitter"],
    answer: "Facebook",
  },
  {
    question: "Which is a backend language?",
    options: ["Python", "HTML", "CSS", "JavaScript"],
    answer: "Python",
  },
  {
    question: "What is 2 + 2 * 2?",
    options: ["6", "8", "4", "2"],
    answer: "6",
  },
  {
    question: "What is the largest ocean?",
    options: ["Pacific", "Atlantic", "Indian", "Arctic"],
    answer: "Pacific",
  },
  {
    question: "Which tag is used for a paragraph in HTML?",
    options: ["<p>", "<div>", "<h1>", "<span>"],
    answer: "<p>",
  },
];

const TestPage = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes

  useEffect(() => {
    if (showResult) return;
    if (timeLeft === 0) {
      calculateScore();
      return;
    }
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, showResult]);

  const handleOptionClick = (option) => {
    setSelectedOption(option);
  };

  const handleNext = () => {
    if (selectedOption === dummyQuestions[currentQuestion].answer) {
      setScore((prev) => prev + 1);
    }
    if (currentQuestion < dummyQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedOption("");
    } else {
      calculateScore();
    }
  };

  const calculateScore = () => {
    if (selectedOption === dummyQuestions[currentQuestion].answer) {
      setScore((prev) => prev + 1);
    }
    setShowResult(true);
  };

  const getPerformance = () => {
    if (score >= 9) return "Excellent";
    if (score >= 6) return "Good";
    if (score >= 3) return "Average";
    return "Needs Improvement";
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  if (showResult) {
    return (
      <div className="dummy-test-container">
        <h2>🎉 Test Completed!</h2>
        <p>Your Score: {score} / {dummyQuestions.length}</p>
        <p>Performance: {getPerformance()}</p>
      </div>
    );
  }

  return (
    <div className="dummy-test-container">
      <h2>Time Left: {formatTime(timeLeft)}</h2>
      <h3>Question {currentQuestion + 1}:</h3>
      <p>{dummyQuestions[currentQuestion].question}</p>

      <div className="options">
        {dummyQuestions[currentQuestion].options.map((option, idx) => (
          <button
            key={idx}
            className={`option-btn ${selectedOption === option ? "selected" : ""}`}
            onClick={() => handleOptionClick(option)}
          >
            {option}
          </button>
        ))}
      </div>

      <button
        className="next-btn"
        onClick={handleNext}
        disabled={!selectedOption}
      >
        Next
      </button>
    </div>
  );
};

export default TestPage;
