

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
import Courses from "./Courses";
import MyCourses from "./MyCourses";
import CoursePage from "./CoursePage";
import CertificatePage from './CertificatePage';
import ProgressPage from "./ProgressPage";
import ProfilePage from "./ProfilePage";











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
        <Route path="/Courses" element={<Courses />} />
        <Route path="/my-courses" element={<MyCourses />} />
        <Route path="/course/:id" element={<CoursePage />} />
        <Route path="/certificate/:id" element={<CertificatePage />} />
         <Route path="/progress" element={<ProgressPage />} />
         <Route path="/profile" element={<ProfilePage />} />


      </Routes>
    </Router>
  );
}

export default App;
