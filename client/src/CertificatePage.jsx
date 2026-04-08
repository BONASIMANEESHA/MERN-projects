import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Certificate.css";

const CertificatePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);

 const username =
  localStorage.getItem("userEmail")?.split("@")[0] || "Student";


  const signatures = [
    "Dr. A. Sharma",
    "Prof. R. Kumar",
    "Course Director",
    "Lead Instructor",
  ];

  const randomSign =
    signatures[Math.floor(Math.random() * signatures.length)];

  useEffect(() => {
    const enrolled =
      JSON.parse(localStorage.getItem("enrolledCourses")) || [];

    const completedCourse = enrolled.find(
      (c) => c.id === Number(id) && c.progress === 100
    );

    if (!completedCourse) {
      navigate("/dashboard");
      return;
    }

    setCourse(completedCourse);
  }, [id, navigate]);

  if (!course) return null;

  return (
    <div className="certificate-page">
      <div className="certificate-box">
        <h1>Certificate of Completion</h1>

        <p>This is to certify that</p>
        <h2>{username}</h2>

        <p>has successfully completed the course</p>
        <h3>{course.title}</h3>

        <p>
          We appreciate your dedication and commitment towards learning.
        </p>

        <div className="certificate-footer">
          <div>
            <p className="sign">{randomSign}</p>
            <p>Authorized Signatory</p>
          </div>
          <div>
            <p>{new Date().toLocaleDateString()}</p>
            <p>Date</p>
          </div>
        </div>

        <div className="certificate-actions">
          <button onClick={() => window.print()}>
            Download / Print
          </button>
          <button onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default CertificatePage;

