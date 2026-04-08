import React, { useEffect, useState } from "react";
import "./MyCourses.css";

const MyCourses = () => {
  const [myCourses, setMyCourses] = useState([]);

  useEffect(() => {
    const storedCourses =
      JSON.parse(localStorage.getItem("enrolledCourses")) || [];
    setMyCourses(storedCourses);
  }, []);

  return (
    <div className="mycourses-page">
      <h1>My Courses</h1>

      {myCourses.length === 0 ? (
        <p className="empty-msg">You have not enrolled in any course yet.</p>
      ) : (
        <div className="mycourses-container">
          {myCourses.map((course) => (
            <div className="mycourse-card" key={course.id}>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <span className="level">{course.level}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCourses;
