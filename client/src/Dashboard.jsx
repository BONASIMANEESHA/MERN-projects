

// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Dashboard.css";

// const Dashboard = () => {
//   const navigate = useNavigate();
//   const [activeSection, setActiveSection] = useState("courses");

// const username =
//   localStorage.getItem("userEmail")?.split("@")[0] || "Student";


//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) navigate("/login");
//   }, [navigate]);

//   const [courses, setCourses] = useState([]);

//   useEffect(() => {
//     const enrolled =
//       JSON.parse(localStorage.getItem("enrolledCourses")) || [];

//     const coursesWithProgress = enrolled.map(course => ({
//       ...course,
//       progress: course.progress || 0,
//     }));

//     setCourses(coursesWithProgress);
//   }, []);

//   // ✅ SKIP COURSE
//   const handleSkip = (id) => {
//     const updatedCourses = courses.filter(course => course.id !== id);
//     setCourses(updatedCourses);
//     localStorage.setItem("enrolledCourses", JSON.stringify(updatedCourses));
//   };

//   return (
//     <div className="student-dashboard">
     
//      <h1 className="welcome">
//   Welcome {username} 👋
// </h1>


//       {/* HORIZONTAL MENU */}
//       <div className="horizontal-menu">
//         <div
//           className={`menu-card ${activeSection === "courses" ? "active" : ""}`}
//           onClick={() => setActiveSection("courses")}
//         >
//           My Courses
//         </div>

//         <div
//           className={`menu-card ${activeSection === "quizzes" ? "active" : ""}`}
//           onClick={() => setActiveSection("quizzes")}
//         >
//           Quizzes
//         </div>

//         <div
//           className={`menu-card ${activeSection === "tests" ? "active" : ""}`}
//           onClick={() => setActiveSection("tests")}
//         >
//           Tests
//         </div>

//         <div
//           className={`menu-card ${activeSection === "actions" ? "active" : ""}`}
//           onClick={() => setActiveSection("actions")}
//         >
//           Quick Actions
//         </div>
//       </div>

//       {/* CONTENT AREA */}
//       <div className="content-area">
//         {/* COURSES */}
//         {activeSection === "courses" && (
//           <>
//             <h2>Enrolled Courses</h2>
//             <div className="course-list">
//               {courses.map((course) => (
//                 <div key={course.id} className="course-card">
//                   <h3>{course.title}</h3>
//                   <p>Progress: {course.progress}%</p>

//                   <div style={{ display: "flex", gap: "10px" }}>
//                     <button onClick={() => navigate(`/course/${course.id}`)}>
//                       Continue
//                     </button>

//                     {/* SKIP BUTTON */}
//                     <button
//                       className="skip-btn"
//                       onClick={() => handleSkip(course.id)}
//                     >
//                       Skip
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </>
//         )}

//         {/* QUIZZES */}
//         {activeSection === "quizzes" && (
//           <>
//             <h2>Quizz</h2>
//             <button class="button" onClick={() => navigate("/quiz")}>
//               Start Quiz
//             </button>
//           </>
//         )}

//         {/* TESTS */}
//         {activeSection === "tests" && (
//           <>
//             <h2>Tests</h2>
//             <button onClick={() => navigate("/test-instructions")}>
//               Start Test
//             </button>
//           </>
//         )}

//         {/* QUICK ACTIONS */}
//         {activeSection === "actions" && (
//           <>
//             <h2>Quick Actions</h2>
//             <div className="action-buttons">
//               <button onClick={() => navigate("/courses")}>View Courses</button>
//               <button onClick={() => navigate("/progress")}>My Progress</button>
//               <button onClick={() => navigate("/profile")}>Profile</button>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Dashboard;


import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("courses");

  const username =
    localStorage.getItem("userEmail")?.split("@")[0] || "Student";

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  useEffect(() => {
    const enrolled =
      JSON.parse(localStorage.getItem("enrolledCourses")) || [];

    const coursesWithProgress = enrolled.map((course) => ({
      ...course,
      progress: course.progress || 0,
    }));

    setCourses(coursesWithProgress);
  }, []);

  const handleSkip = (id) => {
    const updatedCourses = courses.filter((course) => course.id !== id);
    setCourses(updatedCourses);
    localStorage.setItem("enrolledCourses", JSON.stringify(updatedCourses));
  };

  return (
    <div className="student-dashboard">
      <h1 className="welcome">Welcome {username} 👋</h1>

      {/* HORIZONTAL MENU */}
      <div className="horizontal-menu">
        <div
          className={`menu-card ${activeSection === "courses" ? "active" : ""}`}
          onClick={() => setActiveSection("courses")}
        >
          My Courses
        </div>
        <div
          className={`menu-card ${activeSection === "quizzes" ? "active" : ""}`}
          onClick={() => setActiveSection("quizzes")}
        >
          Quizzes
        </div>
        <div
          className={`menu-card ${activeSection === "tests" ? "active" : ""}`}
          onClick={() => setActiveSection("tests")}
        >
          Tests
        </div>
        <div
          className={`menu-card ${activeSection === "actions" ? "active" : ""}`}
          onClick={() => setActiveSection("actions")}
        >
          Quick Actions
        </div>
      </div>

      {/* CONTENT AREA */}
      <div className="content-area">
        {/* COURSES */}
        {activeSection === "courses" && (
          <>
            <h2>Enrolled Courses</h2>
            <div className="course-list">
              {courses.map((course) => (
                <div key={course.id} className="course-card">
                  <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                    <div style={{ width: 60, height: 60 }}>
                      <CircularProgressbar
                        value={course.progress}
                        text={`${course.progress}%`}
                        styles={buildStyles({
                          textSize: "28px",
                          textColor: "#111827",
                          pathColor: "#2563eb",
                          trailColor: "#d1d5db",
                        })}
                      />
                    </div>
                    <div>
                      <h3>{course.title}</h3>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                    <button onClick={() => navigate(`/course/${course.id}`)}>
                      Continue
                    </button>
                    <button
                      className="skip-btn"
                      onClick={() => handleSkip(course.id)}
                    >
                      Skip
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* QUIZZES */}
        {activeSection === "quizzes" && (
          <>
            <h2>Quizzes</h2>
            <button className="start-btn" onClick={() => navigate("/quiz")}>
              Start Quiz
            </button>
          </>
        )}

        {/* TESTS */}
        {activeSection === "tests" && (
          <>
            <h2>Tests</h2>
            <button className="start-btn" onClick={() => navigate("/test-instructions")}>
              Start Test
            </button>
          </>
        )}

        {/* QUICK ACTIONS */}
        {activeSection === "actions" && (
          <>
            <h2>Quick Actions</h2>
            <div className="action-buttons">
              <button onClick={() => navigate("/courses")}>View Courses</button>
              <button onClick={() => navigate("/progress")}>My Progress</button>
              <button onClick={() => navigate("/profile")}>Profile</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
