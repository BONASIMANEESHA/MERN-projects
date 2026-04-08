// // AdminDashboard.jsx
// import React, { useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import "./AdminDashboard.css";

// const AdminDashboard = () => {
//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     const role = localStorage.getItem("role");
//     if (!token || role !== "admin") navigate("/login");
//   }, [navigate]);

//   const stats = {
//     totalStudents: 120,
//     totalCourses: 18,
//     activeCourses: 12,
//   };

//   const performance = [
//     { level: "Excellent", count: 40 },
//     { level: "Average", count: 60 },
//     { level: "Poor", count: 20 },
//   ];

//   const recentEnrollments = [
//     { id: 1, name: "Anil", course: "React" },
//     { id: 2, name: "Divya", course: "Python" },
//     { id: 3, name: "Karthik", course: "AI / ML" },
//   ];
//   const handleTotalStudentsClick = async () => {
//     setShowStudents(!showStudents);

//     if (!showStudents) { // fetch only when opening
//       setLoadingStudents(true);
//       try {
//         const token = localStorage.getItem("token");
//         const res = await axios.get("/api/students", {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         // Assuming backend returns array of students with name & email
//         setStudentsList(res.data);
//       } catch (err) {
//         console.error("Failed to fetch students:", err);
//         alert("Error fetching students. Check console for details.");
//       } finally {
//         setLoadingStudents(false);
//       }
//     }
//   };

//   return (
//     <div className="admin-dashboard">
//       <header className="admin-header">
//         <h1>Admin Dashboard</h1>
//         <button className="logout-btn" onClick={() => navigate("/")}>
//           Logout
//         </button>
//       </header>

//       <section className="stats-container">
//         <div className="stat-card">
//           <h3>Total Students</h3>
//           <p>{stats.totalStudents}</p>
//         </div>
//         <div className="stat-card">
//           <h3>Total Courses</h3>
//           <p>{stats.totalCourses}</p>
//         </div>
//         <div className="stat-card">
//           <h3>Active Courses</h3>
//           <p>{stats.activeCourses}</p>
//         </div>
//       </section>

//       <section className="admin-sections">
//         <div className="admin-box">
//           <h2>Student Performance Overview</h2>
//           <ul>
//             {performance.map((p, i) => (
//               <li key={i}>
//                 {p.level}: <strong>{p.count}</strong>
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div className="admin-box">
//           <h2>Recent Enrollments</h2>
//           <ul>
//             {recentEnrollments.map((s) => (
//               <li key={s.id}>
//                 {s.name} – {s.course}
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div className="admin-box">
//           <h2>Quick Actions</h2>
//           <div className="action-buttons">
//             <button onClick={() => navigate("/add-course")}>Add Course</button>
//             <button onClick={() => navigate("/view-students")}>
//               View Students
//             </button>
//             <button onClick={() => navigate("/reports")}>View Reports</button>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default AdminDashboard;
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [showStudents, setShowStudents] = useState(false);
  const [studentsList, setStudentsList] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (!token || role !== "admin") navigate("/login");
  }, [navigate]);

  // Dummy stats
  const stats = {
    totalStudents: studentsList.length, // dynamic from backend
    totalCourses: 18,
    activeCourses: 12,
  };

  const performance = [
    { level: "Excellent", count: 40 },
    { level: "Average", count: 60 },
    { level: "Poor", count: 20 },
  ];

  const recentEnrollments = [
    { id: 1, name: "Anil", course: "React" },
    { id: 2, name: "Divya", course: "Python" },
    { id: 3, name: "Karthik", course: "AI / ML" },
  ];

  // ✅ Fetch students from backend
  const handleTotalStudentsClick = async () => {
    setShowStudents(!showStudents);

    if (!showStudents) { // fetch only when opening
      setLoadingStudents(true);
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("/api/students", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // Assuming backend returns array of students with name & email
        setStudentsList(res.data);
      } catch (err) {
        console.error("Failed to fetch students:", err);
        alert("Error fetching students. Check console for details.");
      } finally {
        setLoadingStudents(false);
      }
    }
  };

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <h1>Admin Dashboard</h1>
        <button className="logout-btn" onClick={() => navigate("/")}>
          Logout
        </button>
      </header>

      <section className="stats-container">
        <div
          className="stat-card clickable"
          onClick={handleTotalStudentsClick}
        >
          <h3>Total Students</h3>
          <p>{stats.totalStudents}</p>
        </div>
        <div className="stat-card">
          <h3>Total Courses</h3>
          <p>{stats.totalCourses}</p>
        </div>
        <div className="stat-card">
          <h3>Active Courses</h3>
          <p>{stats.activeCourses}</p>
        </div>
      </section>

      {/* Show students list */}
      {showStudents && (
        <section className="admin-sections">
          <div className="admin-box">
            <h2>Logged-in Students</h2>
            {loadingStudents ? (
              <p>Loading students...</p>
            ) : studentsList.length === 0 ? (
              <p>No students logged in</p>
            ) : (
              <ul>
                {studentsList.map((student) => (
                  <li key={student._id}>
                    {student.name} – {student.email}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      <section className="admin-sections">
        <div className="admin-box">
          <h2>Student Performance Overview</h2>
          <ul>
            {performance.map((p, i) => (
              <li key={i}>
                {p.level}: <strong>{p.count}</strong>
              </li>
            ))}
          </ul>
        </div>

        <div className="admin-box">
          <h2>Recent Enrollments</h2>
          <ul>
            {recentEnrollments.map((s) => (
              <li key={s.id}>
                {s.name} – {s.course}
              </li>
            ))}
          </ul>
        </div>

        <div className="admin-box">
          <h2>Quick Actions</h2>
          <div className="action-buttons">
            <button onClick={() => navigate("/add-course")}>Add Course</button>
            <button onClick={() => navigate("/view-students")}>
              View Students
            </button>
            <button onClick={() => navigate("/reports")}>View Reports</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
