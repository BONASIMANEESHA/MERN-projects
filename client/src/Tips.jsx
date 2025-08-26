// // StudyTips.jsx
// import React from "react";
// import "./StudyTips.css";

// const tipsData = {
//   "Web Development": [
//     "Start with HTML, CSS, and JavaScript basics.",
//     "Build small projects like personal portfolios or to-do apps.",
//     "Use platforms like freeCodeCamp or MDN Docs.",
//     "Understand how the DOM works.",
//     "Practice responsive design and browser dev tools.",
//   ],
//   Java: [
//     "Grasp OOP concepts: classes, objects, inheritance, polymorphism.",
//     "Practice coding on HackerRank or LeetCode.",
//     "Work with Java collections and exception handling.",
//     "Build small console-based or GUI-based Java applications.",
//     "Understand JVM, JDK, and JRE differences.",
//   ],
//   Python: [
//     "Focus on syntax, data structures, and loops.",
//     "Work on basic scripts and automation tasks.",
//     "Explore libraries like NumPy, Pandas, and Matplotlib.",
//     "Use Jupyter Notebook for practice and exploration.",
//     "Solve coding challenges on platforms like CodeWars.",
//   ],
//   "Data Science": [
//     "Understand statistics and probability basics.",
//     "Practice Python libraries like Pandas, NumPy, and Seaborn.",
//     "Work on datasets from Kaggle or UCI Repository.",
//     "Learn data visualization and storytelling.",
//     "Understand data preprocessing and EDA (Exploratory Data Analysis).",
//   ],
//   "AI/ML": [
//     "Start with machine learning basics: supervised vs unsupervised.",
//     "Work with Scikit-learn and TensorFlow.",
//     "Study linear regression, decision trees, and SVMs.",
//     "Explore datasets and train simple models.",
//     "Follow ML roadmaps from Coursera or YouTube tutorials.",
//   ],
//   React: [
//     "Master JSX, components, and props.",
//     "Understand useState, useEffect, and routing with React Router.",
//     "Practice creating small projects (to-do list, blog).",
//     "Learn how to handle forms and API calls (Axios/fetch).",
//     "Follow React documentation and real-world examples.",
//   ],
// };

// const StudyTips = () => {
//   return (
//     <div className="study-tips">
//       <h2>Study Tips by Domain</h2>
//       <div className="tips-container">
//         {Object.entries(tipsData).map(([domain, tips]) => (
//           <div key={domain} className="tip-card">
//             <h3>{domain}</h3>
//             <ul>
//               {tips.map((tip, index) => (
//                 <li key={index}>{tip}</li>
//               ))}
//             </ul>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default StudyTips;

import React from "react";
import "./StudyTips.css";
import { useNavigate } from "react-router-dom";

const tipsData = {
  "Web Development": "🌐",
  Java: "☕",
  Python: "🐍",
  "Data Science": "📊",
  "AI/ML": "🤖",
  React: "⚛️",
};

const StudyTips = () => {
  const navigate = useNavigate();

  const handleClick = (domain) => {
    navigate(`/roadmap/${encodeURIComponent(domain)}`);
  };

  return (
    <div className="study-tips">
      <h2>Study Tips by Domain</h2>
      <div className="tips-container">
        {Object.entries(tipsData).map(([domain, icon]) => (
          <div
            key={domain}
            className="tip-card"
            style={{ textAlign: "center", cursor: "pointer" }}
            onClick={() => handleClick(domain)}
          >
            <div style={{ fontSize: "3rem", marginBottom: "10px" }}>{icon}</div>
            <h3 style={{ fontSize: "1.8rem" }}>{domain}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudyTips;

