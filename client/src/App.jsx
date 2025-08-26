













// // import { useState } from "react";
// // import "bootstrap/dist/css/bootstrap.min.css";
// // import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// // import MainPage from "./MainPage";
// // import LoginPage from './LoginPage';
// // import RegisterPage from './RegisterPage';

// // function App() {
// //   const [showForm, setShowForm] = useState(false);

// //   return (
// //     <Router>
// //       <Routes>
// //         {/* Main Page Route */}
// //         <Route
// //           path="/"
// //           element={<MainPage setShowForm={setShowForm} />}
// //         />

// //         {/* Login and Register Routes */}
// //         <Route path="/login" element={<LoginPage />} />
// //         <Route path="/register" element={<RegisterPage />} />
// //         <Route path="/dashboard" element={<Dashboard />} />
// //       </Routes>
// //     </Router>
// //   );
// // }

// // export default App;

// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import RegisterPage from './RegisterPage';
// import LoginPage from './LoginPage';
// import MainPage from './MainPage';
// import Dashboard from './Dashboard';
// import ResultsPage from './ResultsPage';
// import TestInstructionsPage from './TestInstructionsPage';
// import TestPage from './TestPage';
// import Tips from './Tips';

// function App() {
//   return (
//     <Router>
//       <Routes>
//        <Route path="/" element={<MainPage />} />
//         <Route path="/register" element={<RegisterPage />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/dashboard" element={<Dashboard />} />
//         <Route path="/results" element={<ResultsPage />} />
//         <Route path="/test-instructions" element={<TestInstructionsPage />} />
//         <Route path="/test" element={<TestPage />} />
//         <Route path="/tips" element={<Tips />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainPage from './MainPage';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import UpdateProfilePage from './UpdateProfilePage'; // Add this page
import Dashboard from './Dashboard';
import ResultsPage from './ResultsPage';
import TestInstructionsPage from './TestInstructionsPage';
import TestPage from './TestPage';
import Tips from './Tips';
import TakeQuizPage from './TakeQuizPage';
import AdminDashboard from './AdminDashboard';
import RoadmapPage from './RoadmapPage';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/update-profile" element={<UpdateProfilePage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/test-instructions" element={<TestInstructionsPage />} />
        <Route path="/test" element={<TestPage />} />
        <Route path="/tips" element={<Tips />} />
        <Route path="/quiz" element={<TakeQuizPage />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/roadmap/:domain" element={<RoadmapPage />} />

      </Routes>
    </Router>
  );
}

export default App;
