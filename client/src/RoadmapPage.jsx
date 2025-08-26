// import React from "react";
// import { useParams } from "react-router-dom";
// import './RoadmapPage.css';
// const roadmapData = {
//   "Web Development": {
//     color: "#4CAF50",
//     border:"2px",
//     steps: [
//       "1. Learn HTML, CSS, and JavaScript.",
//       "2. Understand the DOM and browser events.",
//       "3. Master responsive design (media queries, flexbox, grid).",
//       "4. Learn a front-end framework (React or Vue).",
//       "5. Explore backend (Node.js, Express) and databases (MongoDB, SQL).",
//       "6. Build full-stack projects and deploy (Netlify, Vercel, Render).",
//     ],
//   },
//   Java: {
//     color: "#e67e22",
//     steps: [
//       "1. Understand Java syntax and OOP principles.",
//       "2. Practice with collections, exceptions, and file I/O.",
//       "3. Work with JavaFX or Swing for GUI applications.",
//       "4. Learn about multithreading and JDBC.",
//       "5. Explore Spring Boot for backend development.",
//       "6. Build projects and prepare for coding interviews.",
//     ],
//   },
//   Python: {
//     color: "#3776AB",
//     steps: [
//       "1. Learn syntax, data types, and control structures.",
//       "2. Practice functions, modules, and file handling.",
//       "3. Work with data structures: lists, dictionaries, sets.",
//       "4. Explore libraries like NumPy, Pandas, and Matplotlib.",
//       "5. Build scripts and automate tasks.",
//       "6. Try web development (Flask/Django) or data science.",
//     ],
//   },
//   "Data Science": {
//     color: "#9C27B0",
//     steps: [
//       "1. Strengthen math foundations (stats, probability, linear algebra).",
//       "2. Learn Python and its data science libraries (Pandas, NumPy).",
//       "3. Practice data wrangling and cleaning techniques.",
//       "4. Learn data visualization (Matplotlib, Seaborn, Plotly).",
//       "5. Work on EDA and machine learning models.",
//       "6. Join Kaggle competitions and build a portfolio.",
//     ],
//   },
//   "AI/ML": {
//     color: "#FF5722",
//     steps: [
//       "1. Understand ML concepts (supervised vs unsupervised).",
//       "2. Learn Scikit-learn, TensorFlow, or PyTorch.",
//       "3. Study key algorithms (regression, SVM, trees, clustering).",
//       "4. Train and evaluate models on real datasets.",
//       "5. Explore deep learning, NLP, or computer vision.",
//       "6. Work on end-to-end AI projects.",
//     ],
//   },
//   React: {
//     color: "#61DBFB",
//     steps: [
//       "1. Understand JSX, components, props, and state.",
//       "2. Master hooks (useState, useEffect, useContext).",
//       "3. Implement routing with React Router.",
//       "4. Learn form handling and API integration (fetch, Axios).",
//       "5. Explore advanced topics (Redux, context API, performance).",
//       "6. Build SPAs and deploy them.",
//     ],
//   },
// };


// const RoadmapPage = () => {
//   const { domain } = useParams();
//   const roadmap = roadmapData[domain];

//   if (!roadmap) {
//     return <h2 style={{ padding: "20px" }}>Roadmap not found for: {domain}</h2>;
//   }

//   return (
//     <div
//       className="roadmap-container"
//       style={{ borderLeft: `10px solid ${roadmap.color}` }}
//     >
//       <h2 className="roadmap-title" style={{ color: roadmap.color }}>
//         {domain} Roadmap
//       </h2>
//       <ol className="roadmap-steps">
//         {roadmap.steps.map((step, index) => (
//           <li key={index} className="roadmap-step">
//             {step}
//           </li>
//         ))}
//       </ol>
//     </div>
//   );
// };

// export default RoadmapPage;




import React from "react";
import { useParams } from "react-router-dom";
import './RoadmapPage.css';

const roadmapData = {
  "Web Development": {
    color: "#4CAF50",
    steps: [
      "1. Learn HTML, CSS, and JavaScript.",
      "2. Understand the DOM and browser events.",
      "3. Master responsive design (media queries, flexbox, grid).",
      "4. Learn a front-end framework (React or Vue).",
      "5. Explore backend (Node.js, Express) and databases (MongoDB, SQL).",
      "6. Build full-stack projects and deploy (Netlify, Vercel, Render).",
    ],
  },
  Java: {
    color: "#e67e22",
    steps: [
      "1. Understand Java syntax and OOP principles.",
      "2. Practice with collections, exceptions, and file I/O.",
      "3. Work with JavaFX or Swing for GUI applications.",
      "4. Learn about multithreading and JDBC.",
      "5. Explore Spring Boot for backend development.",
      "6. Build projects and prepare for coding interviews.",
    ],
  },
  Python: {
    color: "#3776AB",
    steps: [
      "1. Learn syntax, data types, and control structures.",
      "2. Practice functions, modules, and file handling.",
      "3. Work with data structures: lists, dictionaries, sets.",
      "4. Explore libraries like NumPy, Pandas, and Matplotlib.",
      "5. Build scripts and automate tasks.",
      "6. Try web development (Flask/Django) or data science.",
    ],
  },
  "Data Science": {
    color: "#9C27B0",
    steps: [
      "1. Strengthen math foundations (stats, probability, linear algebra).",
      "2. Learn Python and its data science libraries (Pandas, NumPy).",
      "3. Practice data wrangling and cleaning techniques.",
      "4. Learn data visualization (Matplotlib, Seaborn, Plotly).",
      "5. Work on EDA and machine learning models.",
      "6. Join Kaggle competitions and build a portfolio.",
    ],
  },
  "AI/ML": {
    color: "#FF5722",
    steps: [
      "1. Understand ML concepts (supervised vs unsupervised).",
      "2. Learn Scikit-learn, TensorFlow, or PyTorch.",
      "3. Study key algorithms (regression, SVM, trees, clustering).",
      "4. Train and evaluate models on real datasets.",
      "5. Explore deep learning, NLP, or computer vision.",
      "6. Work on end-to-end AI projects.",
    ],
  },
  React: {
    color: "#61DBFB",
    steps: [
      "1. Understand JSX, components, props, and state.",
      "2. Master hooks (useState, useEffect, useContext).",
      "3. Implement routing with React Router.",
      "4. Learn form handling and API integration (fetch, Axios).",
      "5. Explore advanced topics (Redux, context API, performance).",
      "6. Build SPAs and deploy them.",
    ],
  },
};

const RoadmapPage = () => {
  const { domain } = useParams();
  const roadmap = roadmapData[domain];

  if (!roadmap) {
    return <h2 style={{ padding: "20px" }}>Roadmap not found for: {domain}</h2>;
  }

  return (
    <div
      className="roadmap-container"
      style={{ borderLeftColor: roadmap.color }}  // Dynamic left-side border color
    >
      <h2 className="roadmap-title" style={{ color: roadmap.color }}>
        {domain} Roadmap
      </h2>
      <ol className="roadmap-steps">
        {roadmap.steps.map((step, index) => (
          <li key={index} className="roadmap-step">
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default RoadmapPage;
