import React from 'react';

function StudentDashboard() {
  return (
    <div>
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const fullName = e.target.fullName.value;
        const studentCard = e.target.studentCard.value;
        const course = e.target.course.value;

        // Collect multiple module inputs
        const modules = Array.from(
          e.target.querySelectorAll("input[name='modules[]']")
        ).map((input) => input.value);

        if (modules.length < 4 || modules.length > 6) {
          alert("Please add between 4 and 6 modules.");
          return;
        }

        await fetch("http://localhost:5000/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fullName, studentCard, course, modules })
        });

        alert("Registered successfully!");
      }}
    >
      <label>
        Full Name:
        <input type="text" name="fullName" required />
      </label>
      <br /><br />

      <label>
        Student Card:
        <input type="text" name="studentCard" required />
      </label>
      <br /><br />

      <label>
        Select Course:
        <select name="course">
          <option>Software Engineering</option>
          <option>BSCIT</option>
          <option>DICT</option>
        </select>
      </label>
      <br /><br />

      {/* Dynamic Module Inputs */}
      <div id="modules-container">
        <label>Modules (min 4, max 6):</label>
        <br />
        <input type="text" name="modules[]" placeholder="Enter module name" required />
        <br />
        <input type="text" name="modules[]" placeholder="Enter module name" required />
        <br />
        <input type="text" name="modules[]" placeholder="Enter module name" required />
        <br />
        <input type="text" name="modules[]" placeholder="Enter module name" required />
      </div>

      <button
        type="button"
        onClick={() => {
          const container = document.getElementById("modules-container");
          const inputs = container.querySelectorAll("input[name='modules[]']");
          if (inputs.length < 6) {
            const input = document.createElement("input");
            input.type = "text";
            input.name = "modules[]";
            input.placeholder = "Enter module name";
            input.required = true;
            container.appendChild(document.createElement("br"));
            container.appendChild(input);
          } else {
            alert("You can only add up to 6 modules.");
          }
        }}
      >
        + Add Module
      </button>

  <br /><br />
  <button type="submit">Register</button>
</form>

<hr />

<h2>Rate Lecturer</h2>
<form
  onSubmit={async (e) => {
    e.preventDefault();
    const studentCard = e.target.studentCard.value;
    const courseCode = e.target.courseCode.value;
    const lecturerName = e.target.lecturerName.value;
    const rating = e.target.rating.value;

    await fetch("http://localhost:5000/rate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentCard, courseCode, lecturerName, rating })
    });

    alert("Rating submitted!");
  }}
>
  <label>
    Student Card:
    <input type="text" name="studentCard" required />
  </label>
  <br /><br />

  <label>
    Course Code:
    <input type="text" name="courseCode" required />
  </label>
  <br /><br />

  <label>
    Lecturer Name:
    <input type="text" name="lecturerName" required />
  </label>
  <br /><br />

  <label>
    Rating (1-5):
    <input type="number" name="rating" min="1" max="5" required />
  </label>
  <br /><br />

  <button type="submit">Submit Rating</button>
</form>
    </div>
  );
}

export default StudentDashboard;
