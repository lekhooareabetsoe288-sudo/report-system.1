const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",      // your MySQL username
  password: "",      // your MySQL password
  database: "luct_reporting"
});

db.connect(err => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("✅ Connected to MySQL");
});

// ✅ API: register student
app.post("/register", (req, res) => {
  const { fullName, studentCard, course, modules } = req.body;

  if (!Array.isArray(modules) || modules.length < 4 || modules.length > 6) {
    return res.status(400).json({ error: "Modules must be an array with 4 to 6 items" });
  }

  const sql = "INSERT INTO student_registrations (full_name, student_card, course, module) VALUES (?, ?, ?, ?)";
  let completed = 0;
  const total = modules.length;
  let responseSent = false;

  modules.forEach(module => {
    db.query(sql, [fullName, studentCard, course, module], (err, result) => {
      if (err) {
        console.error("Error inserting:", err);
        if (!responseSent) {
          responseSent = true;
          return res.status(500).json({ error: "Failed to register: " + err.message });
        }
      } else {
        completed++;
        if (completed === total && !responseSent) {
          responseSent = true;
          res.json({ message: "Student registered successfully!" });
        }
      }
    });
  });
});

// ✅ API: rate lecturer
app.post("/rate", (req, res) => {
  const { studentCard, courseCode, lecturerName, rating } = req.body;

  const sql = "INSERT INTO student_ratings (student_card, course_code, lecturer_name, rating) VALUES (?, ?, ?, ?)";
  db.query(sql, [studentCard, courseCode, lecturerName, rating], (err, result) => {
    if (err) {
      console.error("Error inserting:", err);
      return res.status(500).json({ error: "Failed to submit rating" });
    }
    res.json({ message: "Rating submitted successfully!" });
  });
});

// ✅ API: submit lecturer report
app.post("/submit-report", (req, res) => {
  const { faculty, className, week, date, courseName, courseCode, lecturerName, studentsPresent, totalStudents, venue, scheduledTime, topic, outcomes, recommendations } = req.body;

  const sql = "INSERT INTO lecturer_reports (faculty, class_name, week, date, course_name, course_code, lecturer_name, students_present, total_students, venue, scheduled_time, topic, outcomes, recommendations) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
  db.query(sql, [faculty, className, week, date, courseName, courseCode, lecturerName, studentsPresent, totalStudents, venue, scheduledTime, topic, outcomes, recommendations], (err, result) => {
    if (err) {
      console.error("Error inserting:", err);
      return res.status(500).json({ error: "Failed to submit report" });
    }
    res.json({ message: "Report submitted successfully!", id: result.insertId });
  });
});

// ✅ API: get lecturer reports
app.get("/lecturer-reports", (req, res) => {
  const sql = "SELECT * FROM lecturer_reports";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching:", err);
      return res.status(500).json({ error: "Failed to fetch reports" });
    }
    res.json(results);
  });
});

// ✅ API: add PRL feedback
app.post("/add-feedback", (req, res) => {
  const { id, prlFeedback } = req.body;

  const sql = "UPDATE lecturer_reports SET prl_feedback = ? WHERE id = ?";
  db.query(sql, [prlFeedback, id], (err, result) => {
    if (err) {
      console.error("Error updating:", err);
      return res.status(500).json({ error: "Failed to add feedback" });
    }
    res.json({ message: "Feedback added successfully!" });
  });
});

// ✅ API: add PRL rating
app.post("/add-prl-rating", (req, res) => {
  const { course, rating } = req.body;

  const sql = "INSERT INTO prl_ratings (course_name, rating) VALUES (?, ?) ON DUPLICATE KEY UPDATE rating = ?";
  db.query(sql, [course, rating, rating], (err, result) => {
    if (err) {
      console.error("Error inserting:", err);
      return res.status(500).json({ error: "Failed to add rating" });
    }
    res.json({ message: "Rating added successfully!" });
  });
});

// ✅ API: add PL course
app.post("/add-course", (req, res) => {
  const { courseName, courseCode, lecturer } = req.body;

  const sql = "INSERT INTO pl_courses (course_name, course_code, lecturer) VALUES (?, ?, ?)";
  db.query(sql, [courseName, courseCode, lecturer], (err, result) => {
    if (err) {
      console.error("Error inserting:", err);
      return res.status(500).json({ error: "Failed to add course" });
    }
    res.json({ message: "Course added successfully!" });
  });
});

// ✅ API: get courses
app.get("/courses", (req, res) => {
  const sql = "SELECT * FROM pl_courses";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching:", err);
      return res.status(500).json({ error: "Failed to fetch courses" });
    }
    res.json(results);
  });
});

// ✅ API: add PL rating
app.post("/add-pl-rating", (req, res) => {
  const { courseCode, rating } = req.body;

  const sql = "INSERT INTO pl_ratings (course_code, rating) VALUES (?, ?) ON DUPLICATE KEY UPDATE rating = ?";
  db.query(sql, [courseCode, rating, rating], (err, result) => {
    if (err) {
      console.error("Error inserting:", err);
      return res.status(500).json({ error: "Failed to add rating" });
    }
    res.json({ message: "Rating added successfully!" });
  });
});

app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});
