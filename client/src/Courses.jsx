import React, { useState } from "react";
import "./Courses.css";

const Courses = () => {
  const initialCourses = [
    { id: 1, title: "Web Development", description: "HTML, CSS, JavaScript, React", level: "Beginner" },
    { id: 2, title: "Python Programming", description: "Core Python, OOPs, Projects", level: "Beginner" },
    { id: 3, title: "Java Programming", description: "Java basics, OOP, Collections", level: "Intermediate" },
    { id: 4, title: "React JS", description: "Hooks, Router, State Management", level: "Intermediate" },
    { id: 5, title: "Node.js & Express", description: "REST APIs, JWT, Middleware", level: "Intermediate" },
    { id: 6, title: "MongoDB", description: "CRUD, Aggregations, Indexes", level: "Beginner" },
    { id: 7, title: "DSA", description: "Arrays, Trees, Graphs, DP", level: "Advanced" },
    { id: 8, title: "Data Science", description: "Pandas, NumPy, ML Basics", level: "Advanced" },
    { id: 9, title: "AI & ML", description: "Supervised & Unsupervised Learning", level: "Advanced" },
    { id: 10, title: "SQL & Databases", description: "Queries, Joins, Indexing", level: "Beginner" },
  ];

  const [enrolledCourses, setEnrolledCourses] = useState(
    JSON.parse(localStorage.getItem("enrolledCourses")) || []
  );

  const handleEnroll = (course) => {
    if (!enrolledCourses.find((c) => c.id === course.id)) {
      const updated = [...enrolledCourses, course];
      setEnrolledCourses(updated);
      localStorage.setItem("enrolledCourses", JSON.stringify(updated));
      alert(`Enrolled in ${course.title} successfully!`);
    }
  };

  return (
    <div className="courses-page">
      <h1>Available Courses</h1>

      <div className="courses-container">
        {initialCourses.map((course) => {
          const isEnrolled = enrolledCourses.some((c) => c.id === course.id);

          return (
            <div className="course-card" key={course.id}>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <span className="level">{course.level}</span>

              <button
                className={`enroll-btn ${isEnrolled ? "enrolled" : ""}`}
                onClick={() => handleEnroll(course)}
                disabled={isEnrolled}
              >
                {isEnrolled ? "Enrolled" : "Enroll"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Courses;
