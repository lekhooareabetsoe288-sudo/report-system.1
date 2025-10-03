import React, { useState, useEffect } from "react";

function PRLDashboard() {
  const [reports, setReports] = useState([]);
  const [feedbacks, setFeedbacks] = useState({});
  const [ratings, setRatings] = useState({}); // PRL ratings
  const [classes, setClasses] = useState([]); // unique classes
  const [courses, setCourses] = useState([]); // unique courses

  useEffect(() => {
    const storedReports = JSON.parse(localStorage.getItem("lecturerReports")) || [];
    setReports(storedReports);

    // extract unique classes & courses for dropdown/display
    const uniqueClasses = [...new Set(storedReports.map(r => r.className))];
    const uniqueCourses = [...new Set(storedReports.map(r => r.courseName))];
    setClasses(uniqueClasses);
    setCourses(uniqueCourses);

    // load stored ratings
    const storedRatings = JSON.parse(localStorage.getItem("prlRatings")) || {};
    setRatings(storedRatings);
  }, []);

  const handleFeedbackChange = (index, value) => {
    setFeedbacks({ ...feedbacks, [index]: value });
  };

  const handleAddFeedback = (index) => {
    const newReports = [...reports];
    newReports[index].prlFeedback = feedbacks[index] || "";
    setReports(newReports);
    localStorage.setItem("lecturerReports", JSON.stringify(newReports));
    alert("Feedback added successfully!");
  };

  const handleRatingChange = (course, value) => {
    setRatings({ ...ratings, [course]: value });
  };

  const handleAddRating = (course) => {
    localStorage.setItem("prlRatings", JSON.stringify(ratings));
    alert(`You rated course ${course} with ${ratings[course]} stars`);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2>PRL Dashboard</h2>

      <h3>Classes</h3>
      {classes.length === 0 ? <p>No classes available</p> : (
        <ul>
          {classes.map((cls, i) => <li key={i}>{cls}</li>)}
        </ul>
      )}

      <h3>Courses</h3>
      {courses.length === 0 ? <p>No courses available</p> : (
        <ul>
          {courses.map((course, i) => (
            <li key={i}>
              {course} &nbsp;
              <input
                type="number"
                min="0"
                max="5"
                placeholder="0-5"
                value={ratings[course] || ""}
                onChange={(e) => handleRatingChange(course, e.target.value)}
                style={{ padding: "3px", width: "50px", marginRight: "5px" }}
              />
              <button onClick={() => handleAddRating(course)} style={{ padding: "3px 6px", cursor: "pointer", borderRadius: "4px" }}>Rate</button>
            </li>
          ))}
        </ul>
      )}

      <h3>Reports & Monitoring</h3>
      {reports.length === 0 ? (
        <p>No reports available yet.</p>
      ) : (
        <table style={{ borderCollapse: "collapse", width: "100%", marginTop: "10px" }}>
          <thead>
            <tr>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Class</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Week</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Course</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Lecturer</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Present</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Total</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Topic</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>PRL Feedback</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report, index) => (
              <tr key={index}>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{report.className}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{report.week}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{report.courseName}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{report.lecturerName}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{report.studentsPresent}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{report.totalStudents}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{report.topic}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>
                  <input
                    type="text"
                    placeholder="Add feedback"
                    value={feedbacks[index] || report.prlFeedback || ""}
                    onChange={(e) => handleFeedbackChange(index, e.target.value)}
                    style={{ padding: "3px", width: "150px" }}
                  />
                </td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>
                  <button
                    onClick={() => handleAddFeedback(index)}
                    style={{ padding: "3px 6px", cursor: "pointer", borderRadius: "4px" }}
                  >
                    Add Feedback
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default PRLDashboard;
