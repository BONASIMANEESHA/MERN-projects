

// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";

// const CoursePage = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [course, setCourse] = useState(null);
//   const [currentLesson, setCurrentLesson] = useState(0);

//   // Dummy lessons with PDF links (example)
//   const lessons = [
//     {
//       title: "Introduction",
//       pdf: "https://archive.org/download/OceanofPDF.comTheAlchemist/_OceanofPDF.com_The_Alchemist.pdf",
//     },
//     {
//       title: "Basics",
//       pdf: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
//     },
//     {
//       title: "Core Concepts",
//       pdf: "https://www.adobe.com/support/products/enterprise/knowledgecenter/media/c4611_sample_explain.pdf",
//     },
//     {
//       title: "Hands-on Practice",
//       pdf: "https://www.hq.nasa.gov/alsj/a17/A17_FlightPlan.pdf",
//     },
//     {
//       title: "Mini Project",
//       pdf: "https://www.orimi.com/pdf-test.pdf",
//     },
//     {
//       title: "Final Assessment",
//       pdf: "https://www.learningcontainer.com/wp-content/uploads/2019/09/sample-pdf-file.pdf",
//     },
//   ];

//   useEffect(() => {
//     const enrolled =
//       JSON.parse(localStorage.getItem("enrolledCourses")) || [];

//     const selectedCourse = enrolled.find(
//       (c) => c.id === Number(id)
//     );

//     if (!selectedCourse) {
//       navigate("/dashboard");
//       return;
//     }

//     setCourse(selectedCourse);
//     setCurrentLesson(selectedCourse.currentLesson || 0);
//   }, [id, navigate]);

//   if (!course) return <h2>Loading course...</h2>;

//   // ✅ Complete lesson
//   const handleCompleteLesson = () => {
//     const nextLesson = currentLesson + 1;
//     const progress = Math.min(
//       Math.round((nextLesson / lessons.length) * 100),
//       100
//     );

//     const enrolled =
//       JSON.parse(localStorage.getItem("enrolledCourses")) || [];

//     const updatedCourses = enrolled.map((c) =>
//       c.id === course.id
//         ? {
//             ...c,
//             currentLesson: nextLesson,
//             progress,
//           }
//         : c
//     );

//     localStorage.setItem(
//       "enrolledCourses",
//       JSON.stringify(updatedCourses)
//     );

//     setCurrentLesson(nextLesson);
//     setCourse({ ...course, progress });
//   };

//   // ✅ Open PDF in new tab
//   const openPDF = (pdfUrl) => {
//     window.open(pdfUrl, "_blank");
//   };

//   return (
//     <div style={{ padding: "30px" }}>
//       <h1>{course.title}</h1>
//       <p>Progress: {course.progress || 0}%</p>

//       <hr />

//       <h3>Lessons</h3>
//       <ul>
//         {lessons.map((lesson, index) => (
//           <li
//             key={index}
//             style={{
//               marginBottom: "8px",
//               fontWeight: index === currentLesson ? "bold" : "normal",
//               color: index < currentLesson ? "green" : "black",
//               cursor: "pointer",
//               textDecoration: "underline",
//             }}
//             onClick={() => openPDF(lesson.pdf)}
//           >
//             {lesson.title} {index < currentLesson && "✔"}
//           </li>
//         ))}
//       </ul>

//       <hr />

//       {currentLesson < lessons.length ? (
//         <>
//           <h3>Current Lesson</h3>
//           <p>{lessons[currentLesson].title}</p>

//           <p>
//             This is the learning content for <b>{lessons[currentLesson].title}</b>.
//           </p>

//           <button onClick={handleCompleteLesson}>
//             Mark as Completed & Continue
//           </button>
//         </>
//       ) : (
//         <>
//           <h2>🎉 Course Completed!</h2>
//           <button
//             onClick={() => navigate(`/certificate/${course.id}`)}
//             style={{ marginRight: "10px" }}
//           >
//             View Certificate
//           </button>

//           <button onClick={() => navigate("/dashboard")}>
//             Back to Dashboard
//           </button>
//         </>
//       )}
//     </div>
//   );
// };

// export default CoursePage;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import "./CoursePage.css";

const CoursePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(0);

  // Dummy lessons with PDF links
  const lessons = [
    {
      title: "Introduction",
      pdf: "https://archive.org/download/OceanofPDF.comTheAlchemist/_OceanofPDF.com_The_Alchemist.pdf",
    },
    {
      title: "Basics",
      pdf: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    },
    {
      title: "Core Concepts",
      pdf: "https://www.adobe.com/support/products/enterprise/knowledgecenter/media/c4611_sample_explain.pdf",
    },
    {
      title: "Hands-on Practice",
      pdf: "https://www.hq.nasa.gov/alsj/a17/A17_FlightPlan.pdf",
    },
    {
      title: "Mini Project",
      pdf: "https://www.orimi.com/pdf-test.pdf",
    },
    {
      title: "Final Assessment",
      pdf: "https://www.learningcontainer.com/wp-content/uploads/2019/09/sample-pdf-file.pdf",
    },
  ];

  useEffect(() => {
    const enrolled =
      JSON.parse(localStorage.getItem("enrolledCourses")) || [];

    const selectedCourse = enrolled.find(
      (c) => c.id === Number(id)
    );

    if (!selectedCourse) {
      navigate("/dashboard");
      return;
    }

    setCourse(selectedCourse);
    setCurrentLesson(selectedCourse.currentLesson || 0);
  }, [id, navigate]);

  if (!course) return <h2>Loading course...</h2>;

  const handleCompleteLesson = () => {
    const nextLesson = currentLesson + 1;
    const progress = Math.min(
      Math.round((nextLesson / lessons.length) * 100),
      100
    );

    const enrolled =
      JSON.parse(localStorage.getItem("enrolledCourses")) || [];

    const updatedCourses = enrolled.map((c) =>
      c.id === course.id
        ? {
            ...c,
            currentLesson: nextLesson,
            progress,
          }
        : c
    );

    localStorage.setItem(
      "enrolledCourses",
      JSON.stringify(updatedCourses)
    );

    setCurrentLesson(nextLesson);
    setCourse({ ...course, progress });
  };

  const openPDF = (pdfUrl) => {
    window.open(pdfUrl, "_blank");
  };

  return (
    <div className="course-page">
      <div className="course-card-main">
        <h1>{course.title}</h1>

        <div className="progress-chart">
          <CircularProgressbar
            value={course.progress}
            text={`${course.progress}%`}
            strokeWidth={10}
            styles={buildStyles({
              textColor: "#1e3a8a",
              pathColor: "#2563eb",
              trailColor: "#dbeafe",
            })}
          />
        </div>

        <hr />

        <h3>Lessons</h3>
        <ul className="lessons-list">
          {lessons.map((lesson, index) => {
            const isActive = index === currentLesson;
            const isCompleted = index < currentLesson;

            return (
              <li
                key={index}
                className={`${isActive ? "active" : ""} ${isCompleted ? "completed" : ""}`}
                onClick={() => openPDF(lesson.pdf)}
              >
                {lesson.title} {isCompleted && "✔"}
              </li>
            );
          })}
        </ul>

        {currentLesson < lessons.length ? (
          <div className="lesson-content">
            <h3>Current Lesson</h3>
            <p>{lessons[currentLesson].title}</p>
            <p>
              This is the learning content for <b>{lessons[currentLesson].title}</b>.
            </p>
            <button className="complete-btn" onClick={handleCompleteLesson}>
              Mark as Completed & Continue
            </button>
          </div>
        ) : (
          <div className="finish-card">
            <h2>🎉 Course Completed!</h2>
            <button
              className="complete-btn"
              onClick={() => navigate(`/certificate/${course.id}`)}
              style={{ marginRight: "10px" }}
            >
              View Certificate
            </button>

            <button className="back-btn" onClick={() => navigate("/dashboard")}>
              Back to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CoursePage;

