import React, { useState, useEffect } from "react";

function PLDashboard() {
  const [courses, setCourses] = useState([]);
  const [courseForm, setCourseForm] = useState({ courseName: "", courseCode: "", lecturer: "" });
  const [reports, setReports] = useState([]);
  const [ratings, setRatings] = useState({}); // store ratings per course

  useEffect(() => {
    // Load courses and reports from localStorage
    const storedCourses = JSON.parse(localStorage.getItem("plCourses")) || [];
    const storedReports = JSON.parse(localStorage.getItem("lecturerReports")) || [];
    setCourses(storedCourses);
    setReports(storedReports);

    // Load ratings
    const storedRatings = JSON.parse(localStorage.getItem("plRatings")) || {};
    setRatings(storedRatings);
  }, []);

  const handleCourseChange = (e) => {
    setCourseForm({ ...courseForm, [e.target.name]: e.target.value });
  };

  const handleAddCourse = (e) => {
    e.preventDefault();
    if (!courseForm.courseName || !courseForm.courseCode || !courseForm.lecturer) {
      alert("Please fill all fields");
      return;
    }
    const newCourses = [...courses, courseForm];
    setCourses(newCourses);
    localStorage.setItem("plCourses", JSON.stringify(newCourses));
    setCourseForm({ courseName: "", courseCode: "", lecturer: "" });
  };

  const handleRatingChange = (courseCode, value) => {
    setRatings({ ...ratings, [courseCode]: value });
  };

  const handleAddRating = (courseCode) => {
    localStorage.setItem("plRatings", JSON.stringify(ratings));
    alert(`Rating for course ${courseCode} saved: ${ratings[courseCode] || 0}`);
  };

  // Extract unique classes and lectures
  const classes = [...new Set(courses.map(c => c.courseCode))];
  const lectures = [...new Set(courses.map(c => c.lecturer))];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2>Program Leader (PL) Dashboard</h2>

      {/* Add Course & Assign Lecturer */}
      <form onSubmit={handleAddCourse} style={{ marginBottom: "20px", border: "1px solid #ccc", padding: "15px", borderRadius: "8px", maxWidth: "700px" }}>
        <h3>Add Course & Assign Lecturer</h3>
        <div style={{ marginBottom: "10px" }}>
          <input
            name="courseName"
            placeholder="Course Name"
            value={courseForm.courseName}
            onChange={handleCourseChange}
            style={{ padding: "5px", width: "200px", marginRight: "10px" }}
          />
          <input
            name="courseCode"
            placeholder="Course Code"
            value={courseForm.courseCode}
            onChange={handleCourseChange}
            style={{ padding: "5px", width: "150px", marginRight: "10px" }}
          />
          <input
            name="lecturer"
            placeholder="Assign Lecturer"
            value={courseForm.lecturer}
            onChange={handleCourseChange}
            style={{ padding: "5px", width: "150px" }}
          />
        </div>
        <button type="submit" style={{ padding: "5px 10px", cursor: "pointer", borderRadius: "5px" }}>Add Course</button>
      </form>

      {/* Courses Table */}
      <h3>Courses & Ratings</h3>
      {courses.length === 0 ? <p>No courses added yet.</p> : (
        <table style={{ borderCollapse: "collapse", width: "100%", marginBottom: "20px" }}>
          <thead>
            <tr>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Course Name</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Course Code</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Lecturer</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Rating</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course, index) => (
              <tr key={index}>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{course.courseName}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{course.courseCode}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{course.lecturer}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>
                  <input
                    type="number"
                    min="0"
                    max="5"
                    placeholder="0-5"
                    value={ratings[course.courseCode] || ""}
                    onChange={(e) => handleRatingChange(course.courseCode, e.target.value)}
                    style={{ padding: "3px", width: "60px" }}
                  />
                </td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>
                  <button onClick={() => handleAddRating(course.courseCode)} style={{ padding: "3px 6px", cursor: "pointer", borderRadius: "4px" }}>Save Rating</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Reports from PRL */}
      <h3>Reports from PRL</h3>
      {reports.length === 0 ? <p>No reports available.</p> : (
        <table style={{ borderCollapse: "collapse", width: "100%", marginBottom: "20px" }}>
          <thead>
            <tr>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Class</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Week</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Course</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Lecturer</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>PRL Feedback</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report, index) => (
              <tr key={index}>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{report.className}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{report.week}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{report.courseName}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{report.lecturerName}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{report.prlFeedback || "No feedback yet"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Monitoring */}
      <h3>Monitoring</h3>
      <p>Total Courses: {courses.length}</p>
      <p>Total Classes: {classes.length}</p>
      <p>Total Lecturers: {lectures.length}</p>
    </div>
  );
}

export default PLDashboard;
