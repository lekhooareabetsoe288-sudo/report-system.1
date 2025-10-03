import React, { useState, useEffect } from "react";

export default function LecturerDashboard({ user }) {
  const [report, setReport] = useState({
    faculty: "",
    className: "",
    week: "",
    date: "",
    courseName: "",
    courseCode: "",
    lecturerName: user.username || "",
    studentsPresent: "",
    totalStudents: "",
    venue: "",
    scheduledTime: "",
    topic: "",
    outcomes: "",
    recommendations: ""
  });

  const [submittedReports, setSubmittedReports] = useState([]);

  useEffect(() => {
    const savedReports = JSON.parse(localStorage.getItem("lecturerReports")) || [];
    setSubmittedReports(savedReports);
  }, []);

  const handleChange = (e) => {
    setReport({ ...report, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    // Validate required fields
    if (!report.faculty || !report.className || !report.week || !report.date || !report.courseName || !report.courseCode) {
      alert("Please fill all required fields!");
      return;
    }

    const newReports = [...submittedReports, report];
    setSubmittedReports(newReports);
    localStorage.setItem("lecturerReports", JSON.stringify(newReports));
    alert("Report submitted successfully!");
    setReport({ ...report, week: "", date: "", topic: "", outcomes: "", recommendations: "", studentsPresent: "", totalStudents: "", venue: "", scheduledTime: "" });
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h2>Lecturer Dashboard</h2>
      <h4>Welcome {user.username}</h4>

      <input type="text" name="faculty" placeholder="Faculty Name" value={report.faculty} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }} /><br/>
      <input type="text" name="className" placeholder="Class Name" value={report.className} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }} /><br/>
      <input type="text" name="week" placeholder="Week of Reporting" value={report.week} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }} /><br/>
      <input type="date" name="date" value={report.date} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }} /><br/>
      <input type="text" name="courseName" placeholder="Course Name" value={report.courseName} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }} /><br/>
      <input type="text" name="courseCode" placeholder="Course Code" value={report.courseCode} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }} /><br/>
      <input type="text" name="lecturerName" placeholder="Lecturer Name" value={report.lecturerName} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }} /><br/>
      <input type="number" name="studentsPresent" placeholder="Actual Students Present" value={report.studentsPresent} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }} /><br/>
      <input type="number" name="totalStudents" placeholder="Total Registered Students" value={report.totalStudents} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }} /><br/>
      <input type="text" name="venue" placeholder="Venue of the Class" value={report.venue} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }} /><br/>
      <input type="text" name="scheduledTime" placeholder="Scheduled Lecture Time" value={report.scheduledTime} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }} /><br/>
      <input type="text" name="topic" placeholder="Topic Taught" value={report.topic} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }} /><br/>
      <textarea name="outcomes" placeholder="Learning Outcomes" value={report.outcomes} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }} /><br/>
      <textarea name="recommendations" placeholder="Recommendations" value={report.recommendations} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }} /><br/>

      <button onClick={handleSubmit} style={{ padding: "10px 20px", background: "green", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>Submit Report</button>

      {submittedReports.length > 0 && (
        <div style={{ marginTop: "30px" }}>
          <h3>Submitted Reports</h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ border: "1px solid #ccc", padding: "5px" }}>Faculty</th>
                <th style={{ border: "1px solid #ccc", padding: "5px" }}>Class</th>
                <th style={{ border: "1px solid #ccc", padding: "5px" }}>Week</th>
                <th style={{ border: "1px solid #ccc", padding: "5px" }}>Date</th>
                <th style={{ border: "1px solid #ccc", padding: "5px" }}>Course</th>
                <th style={{ border: "1px solid #ccc", padding: "5px" }}>Lecturer</th>
                <th style={{ border: "1px solid #ccc", padding: "5px" }}>Present</th>
                <th style={{ border: "1px solid #ccc", padding: "5px" }}>Total</th>
                <th style={{ border: "1px solid #ccc", padding: "5px" }}>Venue</th>
                <th style={{ border: "1px solid #ccc", padding: "5px" }}>Time</th>
                <th style={{ border: "1px solid #ccc", padding: "5px" }}>Topic</th>
              </tr>
            </thead>
            <tbody>
              {submittedReports.map((r, i) => (
                <tr key={i}>
                  <td style={{ border: "1px solid #ccc", padding: "5px" }}>{r.faculty}</td>
                  <td style={{ border: "1px solid #ccc", padding: "5px" }}>{r.className}</td>
                  <td style={{ border: "1px solid #ccc", padding: "5px" }}>{r.week}</td>
                  <td style={{ border: "1px solid #ccc", padding: "5px" }}>{r.date}</td>
                  <td style={{ border: "1px solid #ccc", padding: "5px" }}>{r.courseName}</td>
                  <td style={{ border: "1px solid #ccc", padding: "5px" }}>{r.lecturerName}</td>
                  <td style={{ border: "1px solid #ccc", padding: "5px" }}>{r.studentsPresent}</td>
                  <td style={{ border: "1px solid #ccc", padding: "5px" }}>{r.totalStudents}</td>
                  <td style={{ border: "1px solid #ccc", padding: "5px" }}>{r.venue}</td>
                  <td style={{ border: "1px solid #ccc", padding: "5px" }}>{r.scheduledTime}</td>
                  <td style={{ border: "1px solid #ccc", padding: "5px" }}>{r.topic}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
