import React, { useEffect, useState } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { useNavigate } from "react-router-dom";
import "./ProgressPage.css";

const ProgressPage = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const enrolled = JSON.parse(localStorage.getItem("enrolledCourses")) || [];
    setCourses(enrolled);
  }, []);

  return (
    <div className="progress-page">
      <h1>My Progress</h1>

      {courses.length === 0 ? (
        <p>You have not enrolled in any courses yet.</p>
      ) : (
        <div className="progress-list">
          {courses.map((course) => (
            <div key={course.id} className="progress-card">
              <div className="progress-circle">
                <CircularProgressbar
                  value={course.progress || 0}
                  text={`${course.progress || 0}%`}
                  styles={buildStyles({
                    pathColor: "#2563eb",
                    trailColor: "#d1d5db",
                    textColor: "#111827",
                    textSize: "24px",
                  })}
                />
              </div>
              <h3>{course.title}</h3>
              {course.progress === 100 ? (
                <p>Course Completed ✅</p>
              ) : (
                <p>In Progress...</p>
              )}
            </div>
          ))}
        </div>
      )}

      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        Back to Dashboard
      </button>
    </div>
  );
};

export default ProgressPage;
